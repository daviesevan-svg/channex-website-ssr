// Shared by the smoke test and the external link check: serves the built site
// and pulls links and assets out of its pages.
import "./ts-loader.mjs";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

export const loadApp = (file) => import(path.join(ROOT, "app", file));

/** Serves build/ with Vite's preview server, which runs the real Worker and
 *  Cloudflare's asset handling. Pass a URL to use a server that's already up. */
export async function startSite(existing) {
  if (existing) return { base: new URL(existing).origin, close: async () => {} };
  if (!existsSync(path.join(ROOT, "build/server/wrangler.json"))) {
    console.error("No build found. Run `npm run build` first.");
    process.exit(1);
  }
  process.env.VITE_CONFIG_NATIVE_IGNORE_WARNING = "true";
  process.env.WRANGLER_SEND_METRICS = "false";
  const { preview } = await import("vite");
  const server = await preview({
    root: ROOT,
    logLevel: "error",
    preview: { host: "127.0.0.1", port: 0, open: false },
  });
  return {
    base: `http://127.0.0.1:${server.httpServer.address().port}`,
    close: () => server.close(),
  };
}

/** Memoised GET against the site. Redirects are returned, not followed. */
export function createFetcher(base) {
  const cache = new Map();
  async function load(pathAndQuery) {
    try {
      // Concatenated, so a path can never change the host being contacted.
      const res = await fetch(base + pathAndQuery, {
        redirect: "manual",
        // A crawler user agent makes the server finish rendering before it responds.
        headers: { "user-agent": "channex-smoke-test-bot" },
        signal: AbortSignal.timeout(30_000),
      });
      const type = res.headers.get("content-type") ?? "";
      const bytes = Buffer.from(await res.arrayBuffer());
      const textual = /text|xml|json|javascript/.test(type) && !type.includes("svg");
      return {
        status: res.status,
        type,
        location: res.headers.get("location"),
        size: bytes.length,
        body: textual ? bytes.toString("utf8") : "",
      };
    } catch (err) {
      return { status: 0, type: "", location: null, size: 0, body: "", error: String(err.cause ?? err) };
    }
  }
  return (pathAndQuery) => {
    if (!cache.has(pathAndQuery)) cache.set(pathAndQuery, load(pathAndQuery));
    return cache.get(pathAndQuery);
  };
}

export async function mapLimit(items, limit, fn) {
  const queue = [...items];
  const results = [];
  await Promise.all(
    Array.from({ length: Math.min(limit, queue.length) }, async () => {
      while (queue.length) {
        const item = queue.shift();
        results.push(await fn(item));
      }
    }),
  );
  return results;
}

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
export function decodeEntities(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, code) => {
    if (code[0] !== "#") return ENTITIES[code.toLowerCase()] ?? whole;
    return String.fromCodePoint(code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : Number(code.slice(1)));
  });
}

export function sitemapUrls(xml) {
  return [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((m) => decodeEntities(m[1]));
}

/** Resolves a reference found on `from`. Returns null for mailto:, data: and the like. */
export function resolveRef(ref, from, siteUrl) {
  let url;
  try {
    url = new URL(ref.trim(), siteUrl + from);
  } catch {
    return { invalid: true };
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return null;
  const bare = (host) => host.replace(/^www\./, "");
  if (bare(url.host) !== bare(new URL(siteUrl).host)) return { external: url.href };
  return { path: url.pathname + url.search, hash: url.hash.slice(1) };
}

const TAG = /<([a-z][a-z0-9-]*)((?:\s+[^\s"'<>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'<>]+))?)*)\s*\/?>/gi;
const ATTR = /([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'<>]+)))?/g;

export function* tags(html) {
  for (const [, name, raw] of html.matchAll(TAG)) {
    const attrs = {};
    for (const [, key, a, b, c] of raw.matchAll(ATTR)) attrs[key.toLowerCase()] = decodeEntities(a ?? b ?? c ?? "");
    yield { name: name.toLowerCase(), attrs };
  }
}

export const cssUrls = (css) =>
  [...css.matchAll(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g)].map((m) => m[2]).filter((u) => !u.startsWith("#"));

const srcsetUrls = (value = "") =>
  value.split(",").map((part) => part.trim().split(/\s+/)[0]).filter(Boolean);

const IMAGE_FILE = /\.(avif|gif|ico|jpe?g|png|svg|webp)(\?|#|$)/i;

function* strings(value) {
  if (typeof value === "string") yield value;
  else if (value && typeof value === "object") for (const v of Object.values(value)) yield* strings(v);
}

/** Extracts what the checks need from one HTML document. */
export function parseHtml(html) {
  const page = { title: "", meta: {}, canonical: null, links: [], images: [], assets: [], markdown: [], ids: new Set(), badJsonLd: 0 };

  for (const [, json] of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      for (const s of strings(JSON.parse(json))) {
        if (/^(https?:)?\//.test(s) && IMAGE_FILE.test(s)) page.images.push(s);
      }
    } catch {
      page.badJsonLd++;
    }
  }
  for (const [, css] of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) page.assets.push(...cssUrls(css));

  const markup = html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/(<(script|style)\b[^>]*>)[\s\S]*?<\/\2>/gi, "$1");

  const head = markup.split(/<\/head>/i)[0];
  page.title = decodeEntities(head.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "").trim();

  for (const { name, attrs } of tags(markup)) {
    if (attrs.id) page.ids.add(attrs.id);
    if (attrs.style?.includes("url(")) page.images.push(...cssUrls(attrs.style));
    switch (name) {
      case "a":
      case "area":
        if (attrs.href !== undefined) page.links.push(attrs.href);
        if (attrs.name) page.ids.add(attrs.name);
        break;
      case "img":
        page.images.push(attrs.src ?? "", ...srcsetUrls(attrs.srcset));
        break;
      case "source":
        page.assets.push(...[attrs.src, ...srcsetUrls(attrs.srcset)].filter(Boolean));
        break;
      case "video":
        if (attrs.poster) page.images.push(attrs.poster);
        if (attrs.src) page.assets.push(attrs.src);
        break;
      case "image":
        if (attrs.href) page.images.push(attrs.href);
        break;
      case "script":
      case "iframe":
        if (attrs.src) page.assets.push(attrs.src);
        break;
      case "meta": {
        const key = attrs.name ?? attrs.property;
        if (!key) break;
        page.meta[key] = attrs.content ?? "";
        if ((key === "og:image" || key === "twitter:image") && attrs.content) page.images.push(attrs.content);
        break;
      }
      case "link": {
        if (!attrs.href) break;
        const rel = (attrs.rel ?? "").toLowerCase();
        if (rel === "canonical") page.canonical = attrs.href;
        else if (rel.includes("icon") || attrs.as === "image") page.images.push(attrs.href);
        else if (rel === "alternate" && attrs.type === "text/markdown") page.markdown.push(attrs.href);
        else if (!/preconnect|dns-prefetch/.test(rel)) page.assets.push(attrs.href);
        break;
      }
    }
  }
  return page;
}

/** Links and images in a Markdown or plain-text document, ignoring code. */
export function parseText(text) {
  const prose = text.replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
  const doc = { links: [], images: [] };
  const rest = prose.replace(/(!?)\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g, (_, bang, url) => {
    (bang ? doc.images : doc.links).push(url);
    return " ";
  });
  for (const [url] of rest.matchAll(/https?:\/\/[^\s<>()[\]"'`*]+/g)) doc.links.push(url.replace(/[.,;:!?]+$/, ""));
  return doc;
}
