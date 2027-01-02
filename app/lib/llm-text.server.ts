import {
  goodFit,
  wrongFit,
  PLATFORM_FEE,
  HOTEL_BASE_RATE,
  VR_BASE_RATE,
  HOTEL_TIERS,
  VR_TIERS,
  plan,
  includedFeatures,
  CHANNELS_INCLUDED,
  CALCULATOR_PATH,
  ADDON_NAME,
  ADDON_DESCRIPTION,
  ADDON_HOTEL_RATE,
  ADDON_VR_RATE,
  faqGroups,
  CONTRACT_TERMS,
  OPEN_CHANNEL_FEE,
  OPEN_CHANNEL_URL,
  DUPLICATE_CHANNEL_FEE,
  STRIPE_TOKENISATION_FEE,
  INCLUDED_LIMITS,
  OVERAGE_FEES,
} from "@/data/pricing";
import { blogPosts } from "@/data/blogPosts";
import { integrations } from "@/data/integrations";
import { hasDetailPage, integrationSlug } from "@/lib/integrations.server";
import { SITE_URL } from "@/lib/seo";
import { DPA_PATH, policies, POLICY_INDEX_PATH, TRUST_PATH } from "@/data/legal";
import { certification, questionnaire, STATUS_URL, trustPrecedence, trustTopics, type TrustPoint } from "@/data/trust";

// Plain-text/markdown mirrors of the site for LLMs and agents. Everything is
// generated from the same data modules the pages render from, so it cannot
// drift from what humans see.

export function textResponse(body: string, contentType = "text/markdown") {
  return new Response(body, {
    headers: {
      "Content-Type": `${contentType}; charset=utf-8`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}

const money = (n: number) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// Good-enough converter for the blog posts' HTML content: handles the tags the
// posts actually use (headings, paragraphs, lists, links, images, emphasis,
// hr, tables degrade to text). Not a general-purpose HTML parser.
export function htmlToMarkdown(html: string): string {
  let md = html;
  md = md.replace(/<img[^>]*alt="([^"]*)"[^>]*src="([^"]*)"[^>]*\/?>/gi, "![$1]($2)");
  md = md.replace(/<img[^>]*src="([^"]*)"[^>]*alt="([^"]*)"[^>]*\/?>/gi, "![$2]($1)");
  md = md.replace(/<img[^>]*src="([^"]*)"[^>]*\/?>/gi, "![]($1)");
  md = md.replace(/<a[^>]*href="([^"]*)"[^>]*>(.*?)<\/a>/gis, "[$2]($1)");
  md = md.replace(/<h([1-6])[^>]*>(.*?)<\/h\1>/gis, (_m, level, text) => `\n\n${"#".repeat(Number(level))} ${text.trim()}\n\n`);
  md = md.replace(/<(strong|b)[^>]*>(.*?)<\/\1>/gis, "**$2**");
  md = md.replace(/<(em|i)[^>]*>(.*?)<\/\1>/gis, "*$2*");
  md = md.replace(/<li[^>]*>(.*?)<\/li>/gis, (_m, text) => `- ${text.trim()}\n`);
  md = md.replace(/<hr[^>]*\/?>/gi, "\n\n---\n\n");
  md = md.replace(/<br[^>]*\/?>/gi, "\n");
  // Opt-in: tables marked data-markdown-table keep their columns, so a
  // side-by-side comparison stays readable. Cells must be inline content.
  md = md.replace(/<table[^>]*data-markdown-table[^>]*>(.*?)<\/table>/gis, (_m, body: string) => {
    const rows = [...body.matchAll(/<tr[^>]*>(.*?)<\/tr>/gis)].map((row) =>
      [...row[1].matchAll(/<t[hd][^>]*>(.*?)<\/t[hd]>/gis)].map((cell) => cell[1].replace(/\s+/g, " ").trim()),
    );
    if (rows.length === 0) return "";
    rows.splice(1, 0, rows[0].map(() => "---"));
    return `\n\n${rows.map((cells) => `| ${cells.join(" | ")} |`).join("\n")}\n\n`;
  });
  md = md.replace(/<\/(p|div|ul|ol|table|tr|blockquote)>/gi, "\n\n");
  md = md.replace(/<\/(td|th)>/gi, " ");
  md = md.replace(/<[^>]+>/g, "");
  md = md
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ");
  // Collapse per-line whitespace without destroying paragraph breaks.
  md = md
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n");
  return md.trim();
}

export function buildPricingMarkdown(): string {
  const tierLines = (tiers: { thresh: number; rate: number }[], unit: string) =>
    tiers.map((t) => `  - ${t.thresh.toLocaleString("en-US")}+ ${unit}: ${money(t.rate)}`).join("\n");

  return `# Channex Pricing

> White-label channel manager API pricing for PMS providers and tech partners.
> Human version: ${SITE_URL}/pricing

## Plan: ${plan.name}

${plan.description}

- Platform fee: $${PLATFORM_FEE} per month (flat)

## Per-Property Charges (billed monthly, on top of the platform fee)

### Channel Manager
- Hotels: ${money(HOTEL_BASE_RATE)} per property. Volume discounts:
${tierLines(HOTEL_TIERS, "hotels")}
- Vacation Rentals: ${money(VR_BASE_RATE)} per unit. Volume discounts:
${tierLines(VR_TIERS, "units")}

### ${ADDON_NAME} (optional add-on)
${ADDON_DESCRIPTION}
- Hotels: ${money(ADDON_HOTEL_RATE)} per property per month
- Vacation Rentals: ${money(ADDON_VR_RATE)} per unit per month

### Charged on top (usage and overage)
- Duplicate channel connection: $${DUPLICATE_CHANNEL_FEE} per month, where one property connects to the same OTA more than once. The first connection to each channel is included.
- Stripe tokenisation: ${money(STRIPE_TOKENISATION_FEE)} per transaction. Optional — only if Channex sends card details to Stripe on your behalf.
- Included property size limits:
${INCLUDED_LIMITS.map((l) => `  - ${l.type}: ${l.limits}`).join("\n")}
- Overage, charged only on the excess:
${OVERAGE_FEES.map((o) => `  - ${o.item}: ${o.fee}${o.note ? ` (${o.note})` : ""}`).join("\n")}

### Billing Notes
- Only properties with at least one active channel connection are billed.
- The $${PLATFORM_FEE}/month platform fee is charged per account on top of per-property charges, even with 0 live properties.
- All prices are in USD, excluding VAT. Payment is by card only.
- Billed monthly. ${CONTRACT_TERMS} No setup fees.
- Channex contracts on its standard Customer Agreement, published in full at https://channex.io/terms.

## Example Monthly Cost

total = $${PLATFORM_FEE} + (hotels × hotel_rate) + (vr_units × vr_rate), where the rates
step down at the volume thresholds above. Example: 100 hotels = $${PLATFORM_FEE} + 100 × ${money(HOTEL_BASE_RATE)} = ${money(PLATFORM_FEE + 100 * HOTEL_BASE_RATE)}/month.

Interactive calculator: ${SITE_URL}${CALCULATOR_PATH}

## What's Included

${includedFeatures.map((f) => `- ${f}`).join("\n")}

${CHANNELS_INCLUDED} Full directory: ${SITE_URL}/integrations.md

## Is this the right product for you?

Channex is wholesale infrastructure sold to the people who build hotel software.

A good fit if:
${goodFit.map((f) => `- ${f}`).join("\n")}

Probably not, if:
${wrongFit.map((f) => `- ${f}`).join("\n")}

## Frequently Asked Questions

${faqGroups.map((g) => `### ${g.title}\n\n${g.items.map((f) => `#### ${f.question}\n\n${f.answer}`).join("\n\n")}`).join("\n\n")}

## For OTAs

OTAs connect through [Open Channel](${OPEN_CHANNEL_URL}) for $${OPEN_CHANNEL_FEE} a year, with no property fees.
`;
}

export function buildIntegrationsMarkdown(): string {
  const byCategory = new Map<string, typeof integrations>();
  for (const int of integrations) {
    const primary = int.categories[0] ?? "Other";
    if (!byCategory.has(primary)) byCategory.set(primary, []);
    byCategory.get(primary)!.push(int);
  }

  const sections = [...byCategory.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([category, list]) => {
      const rows = list
        .slice()
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((i) => {
          // Only booking channels have their own page; link the rest by name
          // only so this file never points at a URL that just redirects.
          const label = hasDetailPage(i)
            ? `[${i.name}](${SITE_URL}/integrations/${encodeURIComponent(integrationSlug(i))})`
            : i.name;
          // No vendor website URLs: this file is public, and a list of every
          // partner with its site is exactly what a competitor would scrape.
          // The /integrations page and its JS don't carry them either.
          return `- ${label} (${i.categories.join(", ")})`;
        })
        .join("\n");
      return `## ${category} (${list.length})\n\n${rows}`;
    })
    .join("\n\n");

  const channelCount = integrations.filter(hasDetailPage).length;

  return `# Channex Integrations Directory

> ${channelCount} booking channels available through the Channex channel manager API, and ${integrations.length - channelCount} PMS and technology partners connected to it.
> Booking channels have their own page (linked); PMS and technology partners are listed by name.
> Human version: ${SITE_URL}/integrations

${sections}
`;
}

const absolute = (href: string) => (href.startsWith("/") ? `${SITE_URL}${href}` : href);
const trustLine = ({ text, sources }: TrustPoint) =>
  `- ${text} (Source: ${sources.map(({ label, href }) => `[${label}](${absolute(href)})`).join("; ")})`;

function buildTrustMarkdown(): string {
  const topics = trustTopics.map(({ title, points, table }) => {
    const rows = (table?.rows ?? []).map(([data, period]) => trustLine({ text: `${data}: ${period}`, sources: [table!.source] }));
    return `### ${title}\n${[...rows, ...points.map(trustLine)].join("\n")}`;
  });
  return `## Trust and reliability
Summary: ${SITE_URL}${TRUST_PATH}
Service status: ${STATUS_URL}
${trustPrecedence}

### Certification
${trustLine(certification)}

${topics.join("\n\n")}

### Security questionnaires
${trustLine(questionnaire)}

## Terms and policies
${policies.map(({ name, path, summary }) => `- [${name}](${SITE_URL}${path}) — ${summary}`).join("\n")}
- [Data Protection Addendum](${SITE_URL}${DPA_PATH}) — section 21 of the Customer Agreement
- [All terms and policies](${SITE_URL}${POLICY_INDEX_PATH})`;
}

export function buildLlmsTxt(baseProse: string): string {
  const posts = blogPosts
    .slice()
    .sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime())
    .map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}.md) (${new Date(p.publishDate).toISOString().slice(0, 10)})`)
    .join("\n");

  return `${baseProse.trim()}

${buildTrustMarkdown()}

## Machine-Readable Pages (Markdown)
- [Build your Channex integration](${SITE_URL}/integration-guide.md) — detailed guide for developers and AI coding assistants: scope, implementation, OTA authorization, certification and going live
- [Pricing](${SITE_URL}/pricing.md) — full pricing model, volume tiers, FAQ
- [Integrations directory](${SITE_URL}/integrations.md) — all ${integrations.length} connected channels and PMS systems
- Blog posts: append \`.md\` to any post URL for a markdown version

## Blog Posts
${posts}

## Sitemap
${SITE_URL}/sitemap.xml
`;
}
