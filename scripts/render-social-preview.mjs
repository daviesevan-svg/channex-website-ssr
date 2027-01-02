// Renders the default social preview image from scripts/social-preview.html.
//
//   node scripts/render-social-preview.mjs [output.png]
//
// Run locally and commit the PNG; the Cloudflare build doesn't run this. The
// template is styled with the site's own app/app.css and Tailwind config, so
// fonts and colours match the site. Needs a local Chrome or Chromium (set
// CHROME_PATH if it isn't found).
//
// Social networks cache previews by URL. When the design changes, write to a
// new filename and update DEFAULT_OG_IMAGE in app/lib/seo.ts and the
// redirects in public/_redirects.

import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import postcss from "postcss";
import tailwindcss from "tailwindcss";

const WIDTH = 1200;
const HEIGHT = 630;
const TEMPLATE = "scripts/social-preview.html";
const output = process.argv[2] ?? "public/channex-social-preview.png";

const chrome = [
  process.env.CHROME_PATH,
  "/usr/bin/google-chrome",
  "/usr/local/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].find((p) => p && fs.existsSync(p));
if (!chrome) throw new Error("Chrome not found. Set CHROME_PATH to a Chrome or Chromium binary.");

const loadConfig = createRequire(import.meta.url)("tailwindcss/loadConfig");
const config = loadConfig(path.resolve("tailwind.config.ts"));
const { css } = await postcss([tailwindcss({ ...config, content: [TEMPLATE] })]).process(
  fs.readFileSync("app/app.css", "utf8"),
  { from: "app/app.css" },
);

// Served over HTTP so the template can use the same root-relative paths as
// the site.
const TYPES = { ".woff2": "font/woff2", ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml" };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost").pathname;
  if (url === "/") return res.writeHead(200, { "content-type": "text/html; charset=utf-8" }).end(fs.readFileSync(TEMPLATE));
  if (url === "/site.css") return res.writeHead(200, { "content-type": "text/css" }).end(css);
  const root = path.resolve("public");
  const file = path.join(root, url);
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { "content-type": TYPES[path.extname(file)] ?? "application/octet-stream" }).end(fs.readFileSync(file));
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));

const profile = fs.mkdtempSync(path.join(os.tmpdir(), "social-preview-"));
const browser = spawn(chrome, [
  "--headless=new",
  "--no-sandbox",
  "--disable-gpu",
  "--hide-scrollbars",
  "--force-color-profile=srgb",
  "--remote-debugging-port=0",
  `--user-data-dir=${profile}`,
  "about:blank",
]);

try {
  const endpoint = await new Promise((resolve, reject) => {
    let log = "";
    browser.stderr.on("data", (chunk) => {
      log += chunk;
      const match = log.match(/DevTools listening on (ws:\/\/\S+)/);
      if (match) resolve(match[1]);
    });
    browser.on("exit", (code) => reject(new Error(`Chrome exited (${code}):\n${log}`)));
  });

  const socket = new WebSocket(endpoint);
  await new Promise((resolve, reject) => {
    socket.onopen = resolve;
    socket.onerror = reject;
  });
  let nextId = 0;
  const pending = new Map();
  socket.onmessage = ({ data }) => {
    const msg = JSON.parse(data);
    const call = pending.get(msg.id);
    if (!call) return;
    pending.delete(msg.id);
    if (msg.error) call.reject(new Error(msg.error.message));
    else call.resolve(msg.result);
  };
  const send = (method, params = {}, sessionId) =>
    new Promise((resolve, reject) => {
      pending.set(++nextId, { resolve, reject });
      socket.send(JSON.stringify({ id: nextId, method, params, sessionId }));
    });

  const { targetId } = await send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
  const page = (method, params) => send(method, params, sessionId);
  const evaluate = async (expression) => {
    const { result, exceptionDetails } = await page("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
    return result.value;
  };

  await page("Emulation.setDeviceMetricsOverride", { width: WIDTH, height: HEIGHT, deviceScaleFactor: 1, mobile: false });
  const origin = `http://127.0.0.1:${server.address().port}`;
  await page("Page.navigate", { url: `${origin}/` });
  for (let i = 0; ; i++) {
    if (await evaluate(`location.origin === "${origin}" && document.readyState === "complete"`)) break;
    if (i > 100) throw new Error("Template did not load");
    await new Promise((r) => setTimeout(r, 100));
  }

  // A fallback font or a missing logo would otherwise render silently.
  await evaluate(`(async () => {
    await document.fonts.ready;
    const loaded = new Set([...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family.replace(/"/g, "")));
    for (const family of ["Bricolage Grotesque", "Schibsted Grotesk"]) {
      if (!loaded.has(family)) throw new Error(family + " did not load");
    }
    for (const img of document.images) await img.decode();
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  })()`);

  const { data } = await page("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(output, Buffer.from(data, "base64"));
  console.log(`Wrote ${output} (${WIDTH}x${HEIGHT}, ${Math.round(fs.statSync(output).size / 1024)} KB)`);
  socket.close();
} finally {
  server.close();
  if (browser.exitCode === null) {
    const exited = new Promise((r) => browser.once("exit", r));
    browser.kill();
    await exited;
  }
  fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
}
