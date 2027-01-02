# Channex website (channex.io)

Server-rendered marketing site, deployed as a Cloudflare Worker.

## Stack

- [React Router](https://reactrouter.com/) v8 (framework mode) — file-based routes in `app/routes/`, SSR by default
- React 19 + Vite 8
- [@cloudflare/vite-plugin](https://developers.cloudflare.com/workers/vite-plugin/) — builds and serves the Worker locally
- Tailwind CSS v3 + shadcn/ui components
- TypeScript

Every route exports a `meta()` function so title/description/canonical/Open Graph/Twitter/JSON-LD tags are rendered
server-side (see `app/lib/seo.ts`), rather than injected client-side after hydration.

## Local development

```sh
npm install
npm run dev
```

## Typecheck

```sh
npm run typecheck
```

## Build

```sh
npm run build
```

Outputs `build/client` (static assets) and `build/server` (the Worker bundle).

## Checks

`.github/workflows/ci.yml` runs these on every pull request and on pushes to
`main`. To run the same sequence locally:

```sh
npm run check
```

Or one at a time:

| Command | What it does |
| --- | --- |
| `npm run typecheck` | Generates types and runs `tsc` |
| `npm run lint` | Runs ESLint |
| `npm test` | Unit tests in `tests/` for the pricing calculation and the spam classifier |
| `npm run smoke` | Serves `build/` locally and crawls it (run `npm run build` first) |

The smoke test (`scripts/smoke-test.mjs`) visits every URL in the sitemap and
checks its status, title, description and canonical link, then follows internal
links and anchors and fetches local images and other assets. It also checks the
`.md` mirrors, `llms.txt`, `robots.txt`, 404 handling and redirects. It only
talks to the local server. Pass a URL (`npm run smoke -- http://localhost:4173`)
to test a server that's already running.

What it expects comes from the sitemap, `app/routes.ts`, the blog and
integration data and `public/_redirects`, so new pages are covered
automatically. Edit the script only to:

- pin the target of a redirect in `MAIN_REDIRECTS` (any route file named
  `*-redirect.ts` is checked for a working redirect without this), or
- leave a page out of the sitemap on purpose, by adding it to `NOT_IN_SITEMAP`.

Unit tests use Node's built-in runner. Add a `tests/*.test.mjs` file and import
app modules through `@/` as usual. If you change prices, update the worked
examples in `tests/pricing.test.mjs`.

External links are checked by hand only, after a build:

```sh
npm run check:external
```

The spam defence has its own workflow, `.github/workflows/production-guard.yml`
(`node scripts/check-spam-defence.mjs`).

## Contact form

The form on the homepage and `/contact` posts to the `action` in
`app/routes/contact.tsx`, which validates server-side and hands the enquiry to
`app/lib/contact.server.ts`. That does two independent things so one failing
can't lose a lead:

1. stores the enquiry in D1 (`contact_enquiry`), and
2. emails it to the sales inbox via SparkPost.

The visitor sees success if **either** worked. If both fail, the form says so and
shows the direct email address rather than a success message that isn't true.

The form also asks who the visitor is and, for software vendors and hotel
groups, roughly how many properties they have. The options live in
`app/data/contact.ts`. The answers appear in the email and are stored on a line
above the message in D1, starting `[Enquiry details]`. Spam scoring and duplicate
detection ignore that line. Submissions without these fields are still accepted.

### Required setup

Add **`SPARKPOST_API_KEY`** as an encrypted **Secret** in the Cloudflare
dashboard (Worker → Settings → Variables & Secrets). Until it's set, enquiries
are still captured in D1 — the Worker logs `contact: SPARKPOST_API_KEY is not
set` and the visitor still gets a success page, because nothing was lost.

Do **not** put it in `wrangler.jsonc`: every key in `vars` is re-applied on
deploy and would overwrite the dashboard secret of the same name. (That's why
there is no `vars` block in this repo's config.)

**Account region matters.** SparkPost keys are region-bound and the default here
is the EU host (`https://api.eu.sparkpost.com`), matching the account the
booking engine uses. If this key belongs to a US account, also add a plain
Variable `SPARKPOST_API_URL=https://api.sparkpost.com` — otherwise auth fails
even though the key is valid. A 401/403 logs a hint about exactly this.

### Addresses

Defaults, both overridable with plain Variables:

| Variable | Default |
| --- | --- |
| `CONTACT_TO` | `hello@channex.io` |
| `CONTACT_FROM` | `Channex website <noreply@channex.io>` |

`Reply-To` is set to the enquirer, so replying from the inbox goes back to them.
The `CONTACT_FROM` domain must be a verified sending domain in SparkPost —
`channex.io` itself is **not** configured there, which is why the default sends
from `mail.channex.io`.

Open and click tracking are explicitly disabled (`options.open_tracking` /
`options.click_tracking`). Both default to on in SparkPost; leaving them on
would inject a tracking pixel and rewrite every link through a tracking domain.

### Delivery alerts

SparkPost accepts mail for an address on its own suppression list and then drops
it, so `emailed = 1` means accepted, **not** delivered. Once a day (07:00 UTC,
with the quarantine digest) `app/lib/delivery-monitor.server.ts` checks that the
inbox isn't suppressed and that the last day's enquiries were delivered. Problems
are emailed to `CONTACT_TO`. If that inbox is suppressed or received nothing at all,
the alert goes to `ALERT_FALLBACK_TO` (default `evan@channex.io`) instead, because a
suppression only blocks one address. A healthy day sends nothing.

The SparkPost API key needs read access to suppression lists and message events,
which the current one has. Without it the alert says that it couldn't look. If
SparkPost itself is down no alert can be sent, and the problem is only logged.

### Reading stored enquiries

```sh
npx wrangler d1 execute channex-website --remote \
  --command "SELECT ts, first_name, last_name, email, company, emailed FROM contact_enquiry ORDER BY ts DESC LIMIT 20"
```

`emailed = 0` means the row was captured but the email didn't go out — worth
following up manually. `emailed = 1` means SparkPost accepted it (see above).

### How long enquiries are kept

The same daily cron deletes old rows for good (`app/lib/retention.server.ts`):
submissions quarantined for what they said after 90 days, everything else after
two years. Ones held only for a missing captcha token, the rate limit or a repeat
count as "everything else", because some of them are real enquiries.

### Local development

Put local values in `.dev.vars` (gitignored). Note `.dev.vars` is read by
`npm run dev` but **not** by `vite preview`:

```
SPARKPOST_API_KEY=...
# Optional: point at a stub instead of the real API while testing
# SPARKPOST_API_URL=http://127.0.0.1:8788
```

## Images

Images live in `public/images/`, grouped into `brand/`, `team/`, `blog/` and
`integrations/`. Give new files a descriptive name. Each blog featured image
(`<name>.webp`) needs a `<name>-og.jpg` sibling for social cards.

`public/_redirects` permanently redirects the previous image URLs to their
current locations. If you rename or replace one of those images, update its
redirect too. Cloudflare allows 2,000 static redirects, and they must come
before any wildcard rule.

## Deploy

Push to `main` with a Cloudflare Workers Builds git integration configured (Cloudflare dashboard → Workers & Pages →
Create → Connect to Git), which runs `npm run build` then `wrangler deploy` automatically. To deploy manually:

```sh
npm run deploy
```

`wrangler.jsonc` holds the Worker's non-secret config (name, compatibility date). There are no environment
variables/bindings for this project — it's a static content site with no backend.
