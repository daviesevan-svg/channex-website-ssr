#!/usr/bin/env node
// Optional, manual check of the external links on every sitemap page and in
// llms.txt. Not run in CI: other sites go down or block automated requests.
//
//   npm run build && npm run check:external
import { createFetcher, loadApp, mapLimit, parseHtml, parseText, resolveRef, sitemapUrls, startSite } from "./lib/site.mjs";

const { SITE_URL } = await loadApp("lib/seo.ts");
const site = await startSite(process.argv[2]);
const get = createFetcher(site.base);

const found = new Map(); // external URL -> first page that links to it
function collect(refs, from) {
  for (const ref of refs) {
    const target = resolveRef(ref, from, SITE_URL);
    if (!target?.external) continue;
    const url = target.external.split("#")[0];
    if (!found.has(url)) found.set(url, from);
  }
}

const paths = sitemapUrls((await get("/sitemap.xml")).body).map((u) => new URL(u).pathname);
await mapLimit(paths, 12, async (p) => {
  const page = parseHtml((await get(p)).body);
  collect([...page.links, ...page.images], p);
});
collect(parseText((await get("/llms.txt")).body).links, "/llms.txt");
await site.close();

console.log(`Checking ${found.size} external links...`);

async function request(url, method) {
  const res = await fetch(url, {
    method,
    headers: { "user-agent": "Mozilla/5.0 (compatible; ChannexLinkCheck/1.0; +https://channex.io)" },
    signal: AbortSignal.timeout(15_000),
  });
  await res.body?.cancel();
  return res.status;
}

const broken = [];
const unsure = [];
await mapLimit(found, 8, async ([url, from]) => {
  let status;
  try {
    status = await request(url, "HEAD").catch(() => 0);
    // Many servers mishandle HEAD, so confirm any failure with GET.
    if (status === 0 || status >= 400) status = await request(url, "GET");
  } catch (err) {
    unsure.push(`${err.cause?.code ?? err.name}  ${url}  (on ${from})`);
    return;
  }
  if (status < 400) return;
  (status === 404 || status === 410 ? broken : unsure).push(`${status}  ${url}  (on ${from})`);
});

if (unsure.length) console.log(`\nCouldn't verify (often bot blocking):\n  ${unsure.sort().join("\n  ")}`);
if (broken.length) console.log(`\nBroken:\n  ${broken.sort().join("\n  ")}`);
console.log(`\n${broken.length} broken, ${unsure.length} unverified, ${found.size - broken.length - unsure.length} OK.`);
process.exit(broken.length ? 1 : 0);
