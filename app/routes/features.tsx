import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CopyButton from "@/components/CopyButton";
import IntegrationLimits from "@/components/IntegrationLimits";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { OTA_CHANNEL_COUNT } from "@/data/counts";
import { DATA_HANDLING_DESCRIPTION } from "@/data/integration-copy";
import {
  CARD_PAYMENTS_ID,
  DOCS_URL,
  MESSAGING_PRICES,
  MESSAGING_PRICE_TEXT,
  automationLink,
  automationNote,
  cardIntro,
  cardOptions,
  cardRetention,
  cardRetentionLink,
  certificationLink,
  coreFeatures,
  developerTools,
  exampleChannels,
  type Feature,
  type FeatureLink,
} from "@/data/features";
import type { Route } from "./+types/features";

const CARD_TITLE = "Guest cards and payments";
const DEV_TITLE = "Tools for developers";
const DESCRIPTION =
  "What the Channex channel manager API does: rates and availability, bookings, channel mapping, Airbnb tools, messages and reviews, and guest card handling.";

const sections = [
  ...coreFeatures.map(({ id, nav }) => ({ id, nav })),
  { id: CARD_PAYMENTS_ID, nav: "Cards & payments" },
  { id: "developers", nav: "Developer tools" },
  { id: "limitations", nav: "Limitations" },
];

const featureText = ({ id, summary, points }: Feature) =>
  [summary, ...(id === "messages-reviews" ? [`Costs ${MESSAGING_PRICE_TEXT}.`] : []), ...points].join(" ");

const listed = [
  ...coreFeatures.map((feature) => ({ id: feature.id, name: feature.title, description: featureText(feature) })),
  {
    id: CARD_PAYMENTS_ID,
    name: CARD_TITLE,
    description: [cardIntro, ...cardOptions.map(({ title, text, cost }) => `${title}: ${text}${cost ? ` ${cost}` : ""}`), cardRetention].join(" "),
  },
  {
    id: "developers",
    name: DEV_TITLE,
    description: [...developerTools.map(({ title, text }) => `${title}: ${text}`), automationNote].join(" "),
  },
];

export const meta: Route.MetaFunction = ({ location }) =>
  pageMeta(
    {
      title: "Channel Manager API Features for PMS | Channex",
      description: DESCRIPTION,
      structuredData: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Channex API features",
        url: `${SITE_URL}/features`,
        description: DESCRIPTION,
        publisher: { "@type": "Organization", name: "Channex", url: SITE_URL },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: listed.map(({ id, name, description }, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name,
            description,
            url: `${SITE_URL}/features#${id}`,
          })),
        },
      },
    },
    location,
  );

const lightLink = "font-medium text-signal underline decoration-1 underline-offset-4 hover:text-white";

const Links = ({ links, dark }: { links: FeatureLink[]; dark?: boolean }) => (
  <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
    {links.map(({ label, href }) => (
      <li key={href}>
        {href.startsWith("/") ? (
          <Link to={href} className={dark ? lightLink : "text-link"}>{label}</Link>
        ) : (
          <a href={href} target="_blank" rel="noopener noreferrer" className={dark ? lightLink : "text-link"}>{label}</a>
        )}
      </li>
    ))}
  </ul>
);

const FeatureRow = ({ id, title, summary, points, calls, links }: Feature) => (
  <section id={id} aria-labelledby={`${id}-title`} className="grid scroll-mt-4 gap-6 border-t-2 border-foreground py-10 lg:grid-cols-12 lg:gap-10 lg:py-14">
    <div className="min-w-0 lg:col-span-5">
      <h2 id={`${id}-title`} className="text-3xl font-semibold leading-tight lg:text-4xl">{title}</h2>
      {id === "messages-reviews" && (
        <div className="mt-5">
          <p className="inline-block bg-signal px-2.5 py-1 text-sm font-semibold text-ink">Paid add-on</p>
          <dl className="mt-4 max-w-sm">
            {MESSAGING_PRICES.map(({ price, unit }) => (
              <div key={unit} className="flex flex-row-reverse items-baseline justify-end gap-4 border-t border-border py-3">
                <dt className="text-muted-foreground">{unit}</dt>
                <dd className="w-24 flex-none font-display text-3xl font-semibold tracking-tight">{price}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      {calls && (
        <ul aria-label="Example API calls" className="mt-6 hidden max-w-sm space-y-1.5 bg-ink px-4 py-4 font-mono text-[13px] leading-snug text-white lg:block">
          {calls.map((call) => {
            const [method, path] = call.split(" ");
            return (
              <li key={call} className="break-words"><span className="text-signal">{method}</span> {path}</li>
            );
          })}
        </ul>
      )}
    </div>
    <div className="min-w-0 lg:col-span-7">
      <p className="text-lg leading-relaxed">{summary}</p>
      <ul className="mt-5 space-y-3">
        {points.map((point) => (
          <li key={point} className="relative pl-6 leading-relaxed text-muted-foreground">
            <span aria-hidden="true" className="absolute left-0 top-2.5 h-2 w-2 bg-primary" />
            {point}
          </li>
        ))}
      </ul>
      <Links links={links} />
    </div>
  </section>
);

const Features = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <main>
      <section className="bg-primary pb-12 pt-28 text-white lg:pb-16 lg:pt-36">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h1 className="text-5xl font-semibold leading-[0.98] tracking-[-0.03em] sm:text-6xl lg:col-span-6 lg:text-7xl">
              What the Channex API does
            </h1>
            <p className="text-lg leading-relaxed text-white/90 sm:text-xl lg:col-span-6">
              Channex connects your PMS to {OTA_CHANNEL_COUNT} booking channels. Here's what you can build
              with it, and where each feature is documented.
            </p>
          </div>
          <nav aria-label="On this page" className="mt-10 border-t border-white/30 pt-6 lg:mt-14">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-[15px] font-medium">
              {sections.map(({ id, nav }) => (
                <li key={id}>
                  <a href={`#${id}`} className="underline decoration-white/40 underline-offset-4 hover:text-signal hover:decoration-signal">{nav}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <div className="container mx-auto px-4 pb-4 pt-8 lg:px-6 lg:pb-8 lg:pt-14">
        {coreFeatures.map((feature) => <FeatureRow key={feature.id} {...feature} />)}
      </div>

      <section id={CARD_PAYMENTS_ID} aria-labelledby={`${CARD_PAYMENTS_ID}-title`} className="border-y border-border bg-secondary/50 py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h2 id={`${CARD_PAYMENTS_ID}-title`} className="section-title lg:col-span-6">{CARD_TITLE}</h2>
            <p className="text-lg leading-relaxed text-muted-foreground lg:col-span-6">{cardIntro}</p>
          </div>
          <div className="mt-10 grid gap-px border-2 border-foreground bg-border md:grid-cols-2 lg:mt-12">
            {cardOptions.map(({ title, text, cost, links }) => (
              <div key={title} className="flex flex-col bg-card p-6 lg:p-8">
                <h3 className="text-2xl font-semibold leading-tight">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
                {cost && <p className="mt-3 font-medium"><span className="text-muted-foreground">Cost:</span> {cost}</p>}
                <div className="mt-auto"><Links links={links} /></div>
              </div>
            ))}
          </div>
          <p className="mt-6 border-l-4 border-signal bg-card px-5 py-4 leading-relaxed">
            <strong className="font-semibold">How long cards are kept:</strong> {cardRetention}{" "}
            <a href={cardRetentionLink.href} target="_blank" rel="noopener noreferrer" className="text-link">{cardRetentionLink.label}</a>
          </p>
          <p className="mt-8 max-w-3xl leading-relaxed text-muted-foreground">
            {DATA_HANDLING_DESCRIPTION} We process booking and guest data on your instructions, in line with UK GDPR.{" "}
            <Link to="/trust" className="text-link">See how we handle data and security</Link>
          </p>
        </div>
      </section>

      <section id="developers" aria-labelledby="developers-title" className="bg-ink py-16 text-white lg:py-24">
        <div className="container mx-auto px-4 lg:px-6">
          <h2 id="developers-title" className="section-title">{DEV_TITLE}</h2>
          <div className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:mt-12">
            {developerTools.map(({ title, text, code, links }) => (
              <div key={title} className="min-w-0 border-t border-white/40 pt-5">
                <h3 className="text-2xl font-semibold">{title}</h3>
                <p className="mt-3 leading-relaxed text-white/80">{text}</p>
                {code && (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-md border border-white/15 bg-black/30 px-4 py-3">
                    <code className="min-w-0 break-all font-mono text-sm">{code}</code>
                    <CopyButton text={code} label="Copy URL" />
                  </div>
                )}
                <Links links={links} dark />
              </div>
            ))}
          </div>
          <p className="mt-12 border-t border-white/20 pt-6 leading-relaxed text-white/80">
            {automationNote}{" "}
            <a href={automationLink.href} target="_blank" rel="noopener noreferrer" className={lightLink}>{automationLink.label}</a>
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 lg:px-6 lg:py-24">
        <section aria-labelledby="channels-title" className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          <h2 id="channels-title" className="text-3xl font-semibold leading-tight lg:col-span-5 lg:text-4xl">
            {OTA_CHANNEL_COUNT} booking channels
          </h2>
          <div className="lg:col-span-7">
            <ul className="flex flex-wrap gap-2">
              {exampleChannels.map(({ label, href }) => (
                <li key={href}>
                  <Link to={href} className="block bg-accent px-4 py-2 font-medium text-accent-foreground hover:bg-primary hover:text-white">{label}</Link>
                </li>
              ))}
            </ul>
            <Link to="/integrations" className="text-link mt-5 inline-block">
              See all {OTA_CHANNEL_COUNT} channels
            </Link>
          </div>
        </section>

        <div className="pt-6 lg:pt-10">
          <IntegrationLimits />
        </div>

        <aside className="mt-12 grid gap-6 bg-primary p-6 text-white sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-6">
          <div className="lg:col-span-6">
            <h2 className="text-3xl font-semibold lg:text-4xl">Try it on staging</h2>
            <p className="mt-3 text-lg leading-relaxed text-white/90">
              Build and test for free. Before you go live, your integration goes through{" "}
              <a href={certificationLink.href} target="_blank" rel="noopener noreferrer" className="font-medium text-white underline underline-offset-4">Channex certification</a>.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-6 lg:justify-end">
            <a href="https://staging.channex.io/" target="_blank" rel="noopener noreferrer" className="btn-signal">
              Open staging <ArrowRight size={18} />
            </a>
            <Link to="/contact" className="btn-ghost-light">Talk to the team</Link>
          </div>
        </aside>
        <p className="mt-6 text-muted-foreground">
          Looking for something else? <a href={DOCS_URL} target="_blank" rel="noopener noreferrer" className="text-link">Browse the full docs</a>.
        </p>
      </div>
    </main>
    <Footer />
  </div>
);

export default Features;
