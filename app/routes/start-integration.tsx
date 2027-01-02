import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import type { Route } from "./+types/start-integration";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import IntegrationLimits from "@/components/IntegrationLimits";
import { INTEGRATION_GUIDE_PATH, SYNC_DESCRIPTION } from "@/data/integration-copy";
import { CALCULATOR_PATH, HOTEL_BASE_RATE, PLATFORM_FEE, VR_BASE_RATE } from "@/data/pricing";
import { pageMeta } from "@/lib/seo";

export const meta: Route.MetaFunction = ({ location }) =>
  pageMeta(
    {
      title: "Start Integration | Channel Manager API for PMS",
      description: "How to connect your PMS to the Channex channel manager API: free staging, building, certification, subscribing and your first live property.",
    },
    location,
  );

const DOCS = "https://docs.channex.io";
const STAGING = "https://staging.channex.io/";
const guide = (id: string) => `${INTEGRATION_GUIDE_PATH}#${id}`;

const prices = [
  { value: `$${PLATFORM_FEE}`, label: "platform fee" },
  { value: `$${HOTEL_BASE_RATE}`, label: "per hotel" },
  { value: `$${VR_BASE_RATE.toFixed(2)}`, label: "per vacation rental unit" },
];

interface Step {
  id: string;
  title: string;
  cost?: string;
  body: string;
  points?: string[];
  links: { label: string; href: string }[];
}

const steps: Step[] = [
  {
    id: "fit",
    title: "Check fit and prerequisites",
    body: "Channex is for teams that build the software a property runs on: a commercial PMS, a booking engine or an in-house system. You need:",
    points: [
      "Software that manages availability, prices and reservations.",
      "A developer who can build and maintain an API integration.",
      "A server that keeps the API key private and can receive webhooks.",
    ],
    links: [
      { label: "Choose your scope", href: guide("scope") },
      { label: "Ask about your setup", href: "/contact" },
    ],
  },
  {
    id: "staging",
    title: "Open a staging account",
    cost: "Free",
    body: "Sign up for staging and create an API key. You don't need a sales call or a card. Staging is separate from production, and Channex provides Booking.com test accounts for trying out bookings.",
    links: [
      { label: "Sign up for staging", href: STAGING },
      { label: "Create an API key", href: `${DOCS}/application-documentation/api-key-access` },
    ],
  },
  {
    id: "build",
    title: "Build the integration",
    body: "Connect your PMS to the Channex API. Any AI coding assistant can help, and the guide includes a starter prompt.",
    points: [
      "Create properties, room types and rate plans.",
      "Send availability, rates and restrictions when they change.",
      "Receive bookings by webhook, with polling as a backup.",
      "Add channel setup and mapping to your own interface.",
    ],
    links: [
      { label: "Read the integration guide", href: INTEGRATION_GUIDE_PATH },
      { label: "API reference", href: `${DOCS}/api-v.1-documentation/api-reference` },
    ],
  },
  {
    id: "certification",
    title: "Pass certification",
    cost: "Free",
    body: "Run the certification tests through your PMS and submit the results. Then show the integration working on a live screen-sharing call with the Channex team.",
    links: [
      { label: "How certification works", href: guide("certification") },
      { label: "Certification tests", href: `${DOCS}/api-v.1-documentation/pms-certification-tests` },
    ],
  },
  {
    id: "subscribe",
    title: "Subscribe",
    cost: "Billing starts",
    body: "Nothing is charged until you subscribe after certification. From then on, the platform fee applies even with 0 live properties. Monthly prices, before volume discounts and extras, excluding VAT:",
    links: [
      { label: "Full pricing", href: "/pricing" },
      { label: "Estimate your cost", href: CALCULATOR_PATH },
    ],
  },
  {
    id: "go-live",
    title: "Connect your first live property",
    body: "The property owner authorizes Channex on each OTA. Map the rooms and rates, activate the connection and import future reservations where the channel supports it. Check the result on the OTA before adding more properties.",
    links: [
      { label: "Going live", href: guide("go-live") },
      { label: "OTA authorization", href: guide("access") },
    ],
  },
];

const StepLink = ({ href, label }: { href: string; label: string }) =>
  href.startsWith("/") ? (
    <Link to={href} className="text-link">{label}</Link>
  ) : (
    <a href={href} className="text-link">{label}</a>
  );

export default function StartIntegration() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-28 pb-20">
        <div className="container mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mb-12 max-w-3xl lg:mb-16">
            <p className="eyebrow mb-5">Start integration</p>
            <h1 className="text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">From signup to your first live property</h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Connect your PMS to Booking.com, Airbnb, Expedia and other channels through one API. {SYNC_DESCRIPTION}
            </p>
            <div className="mt-7 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
              <a href={STAGING} className="btn-primary col-span-2">Create a free staging account</a>
              <Link to={INTEGRATION_GUIDE_PATH} className="btn-outline px-2 sm:px-6">Integration guide</Link>
              <a href={`${DOCS}/`} className="btn-outline px-2 sm:px-6">API docs</a>
            </div>
          </div>

          <ol className="border-t-2 border-foreground">
            {steps.map(({ id, title, cost, body, points, links }, i) => (
              <li key={id} id={id} className="grid scroll-mt-8 grid-cols-[2rem_minmax(0,1fr)] gap-x-3 gap-y-4 border-b border-border py-8 md:grid-cols-[4rem_minmax(0,5fr)_minmax(0,7fr)] md:gap-x-8 lg:py-10">
                <span aria-hidden="true" className="font-display text-3xl font-semibold leading-none text-primary md:text-5xl">{i + 1}</span>
                <div>
                  <h2 className="text-2xl font-semibold leading-tight md:text-3xl">{title}</h2>
                  {cost && (
                    <p className={`mt-3 inline-block px-2 py-0.5 text-sm font-semibold ${cost === "Free" ? "bg-accent text-accent-foreground" : "bg-signal text-ink"}`}>{cost}</p>
                  )}
                </div>
                <div className="col-span-2 md:col-span-1">
                  <p className="text-lg leading-relaxed text-muted-foreground">{body}</p>
                  {points && (
                    <ul className="mt-4 space-y-2">
                      {points.map((point) => (
                        <li key={point} className="relative pl-6 leading-relaxed">
                          <span aria-hidden="true" className="absolute left-0 top-2.5 h-2 w-2 bg-primary" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}
                  {id === "subscribe" && (
                    <dl className="mt-5 grid grid-cols-3 border border-border bg-card">
                      {prices.map(({ value, label }) => (
                        <div key={label} className="flex flex-col-reverse justify-end border-l border-border p-3 first:border-l-0 sm:p-4">
                          <dt className="mt-1 text-sm text-muted-foreground">{label}</dt>
                          <dd className="font-display text-2xl font-semibold leading-none sm:text-4xl">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                    {links.map((link) => <li key={link.href}><StepLink {...link} /></li>)}
                  </ul>
                </div>
              </li>
            ))}
          </ol>

          <div className="my-12 lg:my-14">
            <IntegrationLimits />
          </div>

          <aside className="bg-primary p-6 text-white sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:p-10">
            <div className="max-w-xl">
              <h2 className="text-2xl font-semibold sm:text-3xl">Ready for the details?</h2>
              <p className="mt-3 leading-relaxed text-white/90">
                The integration guide covers each step, with common mistakes and a way to check your work.
              </p>
            </div>
            <div className="mt-6 flex flex-none flex-col gap-3 sm:flex-row lg:mt-0">
              <Link to={INTEGRATION_GUIDE_PATH} className="btn-signal">Read the guide <ArrowRight size={18} /></Link>
              <Link to="/contact" className="btn-ghost-light">Talk to the team</Link>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
