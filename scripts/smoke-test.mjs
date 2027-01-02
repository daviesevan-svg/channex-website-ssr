#!/usr/bin/env node
// Smoke test for the built site. Serves build/ locally, crawls every URL in
// the sitemap and checks pages, internal links, local images, the Markdown
// mirrors, llms.txt and redirects. It never contacts another host.
//
//   npm run build && npm run smoke
//   npm run smoke -- http://localhost:4173     # use a server that's already up
//
// Expectations come from the sitemap, app/routes.ts, the data modules and
// public/_redirects, so new pages are covered without editing this file.
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { ROOT, createFetcher, cssUrls, loadApp, mapLimit, parseHtml, parseText, resolveRef, sitemapUrls, startSite } from "./lib/site.mjs";

const { SITE_URL } = await loadApp("lib/seo.ts");
const { default: routeConfig } = await loadApp("routes.ts");
const { blogPosts } = await loadApp("data/blogPosts.ts");
const { integrations } = await loadApp("data/integrations.ts");
const { hasDetailPage, integrationSlug } = await loadApp("lib/integrations.server.ts");
const { CALCULATOR_PATH } = await loadApp("data/pricing.ts");
const { INTEGRATION_GUIDE_PATH } = await loadApp("data/integration-copy.ts");
const { ogImageFor } = await loadApp("lib/og-image.ts");

// Retired URLs that must keep redirecting. Listed by hand so that deleting a
// redirect route fails here. Other *-redirect routes are picked up below.
const MAIN_REDIRECTS = {
  "/pricing-calculator": CALCULATOR_PATH,
  "/connect-first-property": INTEGRATION_GUIDE_PATH,
  "/connect-first-property.md": `${INTEGRATION_GUIDE_PATH}.md`,
  "/comparison/siteminder": "/features",
};

// Static page routes that are deliberately left out of the sitemap.
const NOT_IN_SITEMAP = new Set([]);

const CONCURRENCY = 12;
const started = Date.now();
const failures = [];
const fail = (where, what) => failures.push(`${where}: ${what}`);

const site = await startSite(process.argv[2]);
const get = createFetcher(site.base);
const each = (items, fn) => mapLimit(items, CONCURRENCY, fn);
const statusOf = (res) => res.error ?? `HTTP ${res.status}`;
const isRedirect = (res) => res.status >= 300 && res.status < 400 && res.location;
const decode = (s, fn = decodeURIComponent) => {
  try {
    return fn(s);
  } catch {
    return s;
  }
};
const norm = (p) => decode(new URL(p, SITE_URL).pathname).replace(/(.)\/$/, "$1");
const toPath = (p) => new URL(p, SITE_URL).pathname;

function flatten(routes, parent = "") {
  return routes.flatMap((r) => {
    const full = r.path ? `${parent}/${r.path}`.replace(/\/+/g, "/") : parent || "/";
    return [{ path: full, file: r.file, layout: !r.path && !r.index }, ...flatten(r.children ?? [], full)];
  });
}
const routes = flatten(routeConfig).filter((r) => !r.layout && !/[:*]/.test(r.path));
const isRedirectRoute = (r) => /redirect\.tsx?$/.test(r.file);

// target -> { kind, sources }
const refs = { link: new Map(), image: new Map(), asset: new Map() };
const anchors = new Map(); // "path#hash" -> source

function addRef(kind, ref, from) {
  if (!ref.trim()) {
    if (kind === "image") fail(from, "image with an empty src");
    return;
  }
  const target = resolveRef(ref, from, SITE_URL);
  if (!target || target.external) return;
  if (target.invalid) return fail(from, `malformed ${kind} "${ref}"`);
  if (!refs[kind].has(target.path)) refs[kind].set(target.path, new Set());
  refs[kind].get(target.path).add(from);
  if (kind === "link" && target.hash) {
    const key = `${target.path}#${target.hash}`;
    if (!anchors.has(key)) anchors.set(key, from);
  }
}

const describe = (sources) => {
  const [first] = sources;
  return sources.size > 1 ? `${first} (+${sources.size - 1} more)` : first;
};

/** Follows internal redirects to the final response. */
async function follow(start) {
  let current = start;
  let hash = "";
  for (let hop = 0; hop < 5; hop++) {
    const res = await get(current);
    if (!isRedirect(res)) return { res, path: current, hash };
    const next = resolveRef(res.location.replace(site.base, ""), current, SITE_URL);
    if (!next?.path) return { res: { status: 200, type: "", body: "" }, path: null, hash: "" };
    current = next.path;
    hash = next.hash || hash;
  }
  return { res: { status: 0, error: "too many redirects" }, path: current, hash };
}

const pages = new Map(); // path -> parsed HTML
const mirrors = new Map(); // mirror path -> expected heading (or null)

function collectPage(from, html) {
  const page = parseHtml(html);
  pages.set(from, page);
  for (const ref of page.links) addRef("link", ref, from);
  for (const ref of page.images) addRef("image", ref, from);
  for (const ref of page.assets) addRef("asset", ref, from);
  for (const ref of page.markdown) {
    const target = resolveRef(ref, from, SITE_URL);
    if (target?.path && !mirrors.has(target.path)) mirrors.set(target.path, null);
  }
  return page;
}

function collectText(from, text) {
  const doc = parseText(text);
  for (const ref of doc.links) addRef("link", ref, from);
  for (const ref of doc.images) addRef("image", ref, from);
  return doc;
}

// --- Sitemap ---------------------------------------------------------------
const sitemap = await get("/sitemap.xml");
if (sitemap.status !== 200 || !sitemap.type.includes("xml")) fail("/sitemap.xml", `expected XML, got ${statusOf(sitemap)} ${sitemap.type}`);
const sitemapPaths = [];
const listed = new Set();
for (const loc of sitemapUrls(sitemap.body)) {
  if (!loc.startsWith(`${SITE_URL}/`)) {
    fail("/sitemap.xml", `${loc} is outside ${SITE_URL}`);
    continue;
  }
  const p = toPath(loc);
  if (listed.has(norm(p))) fail("/sitemap.xml", `${p} is listed twice`);
  listed.add(norm(p));
  sitemapPaths.push(p);
}
if (!listed.has("/")) fail("/sitemap.xml", "the homepage is missing");

const expectListed = (p, source) => {
  if (!listed.has(norm(p))) fail("/sitemap.xml", `${p} (${source}) is missing`);
};
for (const r of routes) {
  if (r.file.endsWith(".tsx") && !/\.[a-z]+$/.test(r.path) && !isRedirectRoute(r) && !NOT_IN_SITEMAP.has(r.path)) {
    expectListed(r.path, "app/routes.ts");
  }
}
for (const post of blogPosts) {
  const p = `/blog/${post.slug}`;
  expectListed(p, "blogPosts");
  mirrors.set(toPath(`${p}.md`), post.title);
  for (const img of [post.featuredImage, ogImageFor(post.featuredImage), post.author?.avatar]) {
    if (img) addRef("image", img, p);
  }
}
for (const int of integrations) {
  if (hasDetailPage(int)) expectListed(`/integrations/${integrationSlug(int)}`, "integrations");
  if (int.icon) addRef("image", int.icon, "/integrations");
}
for (const r of routes) {
  if (r.path.endsWith(".md") && !isRedirectRoute(r)) mirrors.set(r.path, null);
}

// --- Pages -----------------------------------------------------------------
const titles = new Map();
await each(sitemapPaths, async (p) => {
  const res = await get(p);
  if (res.status !== 200) return fail(p, `expected HTTP 200, got ${statusOf(res)}${res.location ? ` -> ${res.location}` : ""}`);
  if (!res.type.includes("text/html")) return fail(p, `expected HTML, got ${res.type}`);
  if (!res.body.trimEnd().endsWith("</html>")) fail(p, "HTML is truncated");
  const page = collectPage(p, res.body);
  if (!page.title) fail(p, "missing <title>");
  else if (titles.has(page.title)) fail(p, `same <title> as ${titles.get(page.title)}: "${page.title}"`);
  else titles.set(page.title, p);
  if (!page.meta.description?.trim()) fail(p, "missing meta description");
  if (/noindex/i.test(page.meta.robots ?? "")) fail(p, "is in the sitemap but marked noindex");
  if (!page.canonical) fail(p, "missing canonical link");
  else if (norm(page.canonical) !== norm(p)) fail(p, `canonical points to ${page.canonical}`);
  if (page.badJsonLd) fail(p, "invalid JSON-LD");
});

// --- Markdown mirrors and llms.txt -------------------------------------------
function checkText(p, res, type) {
  if (res.status !== 200) {
    fail(p, `expected HTTP 200, got ${statusOf(res)}`);
    return false;
  }
  if (!res.type.includes(type)) fail(p, `expected ${type}, got ${res.type}`);
  if (!/^# \S/.test(res.body)) fail(p, "doesn't start with a Markdown heading");
  if (res.body.length < 200) fail(p, `suspiciously short (${res.body.length} characters)`);
  const prose = res.body.replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
  const leak = prose.match(/\[object Object\]|\$\{|\$undefined|\$NaN/);
  if (leak) fail(p, `contains "${leak[0]}"`);
  collectText(p, res.body);
  return true;
}

await each(mirrors, async ([p, heading]) => {
  const res = await get(p);
  if (checkText(p, res, "text/markdown") && heading && !res.body.startsWith(`# ${heading}\n`)) {
    fail(p, `heading doesn't match "${heading}"`);
  }
});

const llms = await get("/llms.txt");
if (checkText("/llms.txt", llms, "text/plain")) {
  const linked = new Set(parseText(llms.body).links.map((l) => resolveRef(l, "/llms.txt", SITE_URL)?.path).filter(Boolean).map(norm));
  for (const p of [...mirrors.keys(), "/sitemap.xml"]) {
    if (!linked.has(norm(p))) fail("/llms.txt", `doesn't link to ${p}`);
  }
}

const robots = await get("/robots.txt");
if (robots.status !== 200) fail("/robots.txt", statusOf(robots));
else if (!robots.body.includes(`Sitemap: ${SITE_URL}/sitemap.xml`)) fail("/robots.txt", "doesn't point to the sitemap");

for (const p of ["/smoke-test-missing-page", "/blog/smoke-test-missing-post", "/blog/smoke-test-missing-post.md", "/integrations/smoke-test-missing"]) {
  const res = await get(p);
  if (res.status !== 404) fail(p, `expected HTTP 404, got ${statusOf(res)}`);
}

// --- Redirects ---------------------------------------------------------------
const redirects = new Map(Object.entries(MAIN_REDIRECTS).map(([from, to]) => [from, { to, status: 301 }]));
for (const r of routes) {
  if (isRedirectRoute(r) && !redirects.has(r.path)) redirects.set(r.path, { to: null });
}
for (const int of integrations) {
  const slug = integrationSlug(int);
  if (!hasDetailPage(int)) redirects.set(toPath(`/integrations/${slug}`), { to: "/integrations", status: 301 });
  else if (int.id !== slug) redirects.set(toPath(`/integrations/${int.id}`), { to: `/integrations/${slug}`, status: 301 });
}
const staticRedirects = path.join(ROOT, "public/_redirects");
if (existsSync(staticRedirects)) {
  for (const line of readFileSync(staticRedirects, "utf8").split("\n")) {
    const [from, to, status = "302"] = line.trim().split(/\s+/);
    // Wildcard and placeholder rules have no single URL to request.
    if (!from || from.startsWith("#") || !to || /[*:]/.test(from)) continue;
    redirects.set(toPath(from), { to, status: Number(status) });
  }
}

await each(redirects, async ([from, { to, status }]) => {
  const res = await get(from);
  if (status === 200) {
    if (res.status !== 200) fail(from, `rewrite expected HTTP 200, got ${statusOf(res)}`);
    return;
  }
  if (!isRedirect(res) || (status && res.status !== status)) {
    return fail(from, `expected ${status ?? "a"} redirect, got ${statusOf(res)}`);
  }
  const actual = new URL(res.location.replace(site.base, ""), SITE_URL + from);
  if (to) {
    const expected = new URL(to, SITE_URL + from);
    if (decode(actual.href, decodeURI) !== decode(expected.href, decodeURI)) fail(from, `redirects to ${res.location}, expected ${to}`);
  }
  const target = resolveRef(actual.href, from, SITE_URL);
  if (!target?.path) return;
  const { res: landed } = await follow(target.path);
  if (landed.status !== 200) fail(from, `redirects to ${target.path}, which returns ${statusOf(landed)}`);
  else if (target.hash) anchors.set(`${target.path}#${target.hash}`, from);
});

// --- Links, images and assets ------------------------------------------------
const checked = new Set();
async function checkLinks() {
  for (;;) {
    const batch = [...refs.link.keys()].filter((p) => !checked.has(p));
    if (!batch.length) return;
    batch.forEach((p) => checked.add(p));
    await each(batch, async (p) => {
      const { res, path: final } = await follow(p);
      if (res.status !== 200) return fail(describe(refs.link.get(p)), `broken link ${p} (${statusOf(res)})`);
      // Pages outside the sitemap still get their own links and images checked.
      if (final && res.type.includes("text/html") && !pages.has(final)) collectPage(final, res.body);
    });
  }
}
await checkLinks();

for (const [key, from] of anchors) {
  const [p, hash] = key.split("#");
  const { res, path: final } = await follow(p);
  const page = pages.get(final);
  if (res.status !== 200 || !page || hash === "top" || hash.startsWith(":~:")) continue;
  if (!page.ids.has(decode(hash))) fail(from, `link ${key} has no matching id on the page`);
}

await each(refs.image, async ([p, sources]) => {
  const { res } = await follow(p);
  if (res.status !== 200) fail(describe(sources), `broken image ${p} (${statusOf(res)})`);
  else if (!res.type.startsWith("image/")) fail(describe(sources), `${p} is ${res.type || "untyped"}, not an image`);
  else if (!res.size) fail(describe(sources), `image ${p} is empty`);
});

await each(refs.asset, async ([p, sources]) => {
  const { res } = await follow(p);
  if (res.status !== 200) return fail(describe(sources), `broken asset ${p} (${statusOf(res)})`);
  if (res.type.includes("text/css")) {
    for (const url of cssUrls(res.body)) {
      const target = resolveRef(url, p, SITE_URL);
      if (!target?.path) continue;
      const inner = (await follow(target.path)).res;
      if (inner.status !== 200) fail(p, `broken asset ${target.path} (${statusOf(inner)})`);
    }
  }
});

await site.close();

const summary =
  `${sitemapPaths.length} pages, ${refs.link.size} internal links, ${refs.image.size} images, ` +
  `${refs.asset.size} other assets, ${mirrors.size} Markdown mirrors, ${redirects.size} redirects ` +
  `in ${((Date.now() - started) / 1000).toFixed(1)}s`;

if (failures.length) {
  console.error(failures.sort().map((f) => `FAIL  ${f}`).join("\n"));
  console.error(`\n${failures.length} problem(s) found. Checked ${summary}.`);
  process.exit(1);
}
console.log(`Smoke test passed: ${summary}.`);
process.exit(0);
