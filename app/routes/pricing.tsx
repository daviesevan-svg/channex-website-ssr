import { useState, type ReactNode } from "react";
import { Link } from "react-router";
import { ArrowDown, Check, Minus, Plus, X } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PricingCalculator from "@/components/PricingCalculator";
import { pageMeta } from "@/lib/seo";
import { SYNC_DESCRIPTION } from "@/data/integration-copy";
import {
  faqs,
  faqGroups,
  OPEN_CHANNEL_FEE,
  OPEN_CHANNEL_URL,
  plan,
  includedFeatures,
  CHANNELS_INCLUDED,
  CALCULATOR_ID,
  ADDON_NAME,
  ADDON_DESCRIPTION,
  ADDON_HOTEL_RATE,
  ADDON_VR_RATE,
  PLATFORM_FEE,
  HOTEL_BASE_RATE,
  VR_BASE_RATE,
  HOTEL_TIERS,
  VR_TIERS,
  INCLUDED_LIMITS,
  OVERAGE_FEES,
  USAGE_FEES,
  goodFit,
  wrongFit,
  type VolumeTier,
} from "@/data/pricing";
import type { Route } from "./+types/pricing";

export const meta: Route.MetaFunction = ({ location }) => [
  ...pageMeta(
    {
      title: "Pricing | White-label Channel Manager API",
      description: `One plan: $${PLATFORM_FEE}/month plus $${HOTEL_BASE_RATE} per connected hotel or $${VR_BASE_RATE.toFixed(2)} per vacation rental unit, with volume discounts at scale.`,
      structuredData: {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    },
    location,
  ),
  // Machine-readable mirror of this page for LLMs/agents.
  { tagName: "link", rel: "alternate", type: "text/markdown", href: "/pricing.md" },
];

const money = (n: number) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const price = (n: number) => (Number.isInteger(n) ? `$${n}` : money(n));

const heading = "text-3xl font-semibold leading-[1.05] tracking-[-0.025em] sm:text-4xl lg:text-5xl";

function Section({ id, title, intro, children }: { id?: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="container mx-auto scroll-mt-6 px-4 py-12 lg:px-6 lg:py-16">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <h2 className={heading}>{title}</h2>
          {intro && <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">{intro}</p>}
        </div>
        <div className="min-w-0 lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}

function PriceCell({ title, amount, unit, children }: { title: string; amount: number; unit: string; children: ReactNode }) {
  return (
    <div className="border-b border-border py-8 md:border-l md:px-6 md:first:border-l-0 md:first:pl-0 md:last:pr-0 lg:px-10">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="mt-4">
        <span className="block font-display text-6xl font-semibold leading-none tracking-[-0.03em] lg:text-7xl">{price(amount)}</span>
        <span className="mt-2 block text-muted-foreground">{unit}</span>
      </p>
      <div className="mt-6">{children}</div>
    </div>
  );
}

function Tiers({ tiers, units }: { tiers: VolumeTier[]; units: string }) {
  return (
    <>
      <h3 className="font-sans text-sm font-semibold tracking-normal">Volume discounts</h3>
      <dl className="mt-2 text-sm">
        {tiers.map((t) => (
          <div key={t.thresh} className="flex justify-between gap-4 border-t border-border py-2">
            <dt className="text-muted-foreground">{t.thresh.toLocaleString("en-US")}+ {units}</dt>
            <dd className="font-semibold tabular-nums">{money(t.rate)}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

function FeeRow({ label, fee, note }: { label: string; fee: string; note?: string }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-1 border-b border-border py-4">
      <dt className="font-medium">{label}</dt>
      <dd className="whitespace-nowrap font-semibold tabular-nums">{fee}</dd>
      {note && <dd className="col-span-2 text-sm leading-relaxed text-muted-foreground">{note}</dd>}
    </div>
  );
}

const Pricing = () => {
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pb-8 pt-28 lg:pt-36">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-6">
              <p className="eyebrow mb-5">One plan · no sales negotiation</p>
              <h1 className="text-6xl font-semibold leading-[0.95] tracking-[-0.03em] sm:text-7xl lg:text-8xl">Pricing</h1>
            </div>
            <p className="text-lg leading-relaxed text-muted-foreground lg:col-span-6">
              The {plan.name} plan is a flat monthly platform fee plus a charge per connected property.{" "}
              {plan.description}
            </p>
          </div>

          <div className="mt-10 grid border-t-2 border-foreground md:grid-cols-3 lg:mt-14">
            <PriceCell title="Platform fee" amount={PLATFORM_FEE} unit="per month">
              <p className="leading-relaxed text-muted-foreground">
                Charged per account, even with 0 live properties. No setup fee. Billed monthly, cancel any time
                with 30 days' notice.
              </p>
              <a href={`#${CALCULATOR_ID}`} className="btn-primary mt-6 w-full px-4 sm:w-auto sm:px-6 md:w-full md:px-3">
                Calculate your cost <ArrowDown size={18} />
              </a>
            </PriceCell>
            <PriceCell title="Hotels" amount={HOTEL_BASE_RATE} unit="per property, per month">
              <Tiers tiers={HOTEL_TIERS} units="properties" />
            </PriceCell>
            <PriceCell title="Vacation rentals" amount={VR_BASE_RATE} unit="per unit, per month">
              <Tiers tiers={VR_TIERS} units="units" />
            </PriceCell>
          </div>

          <p className="mt-5 max-w-4xl text-sm leading-relaxed text-muted-foreground">
            Only properties with at least one active channel connection are billed. Volume discounts apply
            automatically, with nothing to negotiate and no minimum commitment. All prices are in USD and exclude VAT.
          </p>
        </div>

        <Section title="What's included" intro={SYNC_DESCRIPTION}>
          <ul className="grid border-t-2 border-foreground sm:grid-cols-2 sm:gap-x-10">
            {includedFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-3 border-b border-border py-3.5">
                <Check size={20} className="mt-0.5 flex-none text-primary" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            {CHANNELS_INCLUDED}{" "}
            <Link to="/integrations" className="text-link">See all integrations</Link>
          </p>

          <div className="mt-10 grid gap-6 border border-border bg-card p-5 sm:grid-cols-2 sm:p-6">
            <div>
              <p className="text-sm font-semibold text-primary">Optional add-on</p>
              <h3 className="mt-1 text-2xl font-semibold">{ADDON_NAME}</h3>
              <p className="mt-2 text-muted-foreground">{ADDON_DESCRIPTION}</p>
            </div>
            <dl className="self-center">
              <div className="flex flex-wrap justify-between gap-x-4 border-b border-border py-2.5">
                <dt>Hotels</dt>
                <dd className="font-semibold tabular-nums">{price(ADDON_HOTEL_RATE)} <span className="font-normal text-muted-foreground">/ property / month</span></dd>
              </div>
              <div className="flex flex-wrap justify-between gap-x-4 pt-2.5">
                <dt>Vacation rentals</dt>
                <dd className="font-semibold tabular-nums">{price(ADDON_VR_RATE)} <span className="font-normal text-muted-foreground">/ unit / month</span></dd>
              </div>
            </dl>
          </div>
        </Section>

        <section id={CALCULATOR_ID} className="mt-4 border-y border-border bg-secondary/50 py-14 lg:mt-8 lg:py-20">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="mb-8 grid gap-4 lg:mb-10 lg:grid-cols-12 lg:items-end lg:gap-10">
              <h2 className={`${heading} lg:col-span-6`}>Pricing calculator</h2>
              <p className="text-lg leading-relaxed text-muted-foreground lg:col-span-6">
                Enter your portfolio size to estimate your monthly cost, including volume discounts.
              </p>
            </div>
            <PricingCalculator />
          </div>
        </section>

        {/* Charged on top — the fees that used to live only in the contract */}
        <div className="pt-4 lg:pt-8">
          <Section
            id="other-charges"
            title="What else can be charged"
            intro="Most accounts never see these. They are published here so nothing on your invoice arrives unannounced."
          >
            <h3 className="border-b-2 border-foreground pb-3 text-2xl font-semibold">Usage fees</h3>
            <dl>
              {USAGE_FEES.map((f) => <FeeRow key={f.item} label={f.item} fee={f.fee} note={f.note} />)}
            </dl>

            <h3 className="mt-12 border-b-2 border-foreground pb-3 text-2xl font-semibold">Property size limits and overage</h3>
            <p className="py-4 leading-relaxed text-muted-foreground">
              Overage applies only to the part of a property above these included limits.
            </p>
            <dl className="border-t border-border">
              {INCLUDED_LIMITS.map((l) => (
                <div key={l.type} className="flex flex-col justify-between gap-1 border-b border-border py-4 sm:flex-row sm:gap-6">
                  <dt className="font-medium">{l.type}</dt>
                  <dd className="text-muted-foreground sm:text-right">{l.limits}</dd>
                </div>
              ))}
              {OVERAGE_FEES.map((o) => (
                <FeeRow key={o.item} label={o.item} fee={o.fee} note={o.note ? o.note[0].toUpperCase() + o.note.slice(1) : undefined} />
              ))}
            </dl>
          </Section>
        </div>

        <Section
          title="Is this right for you?"
          intro="Channex is wholesale infrastructure sold to the people who build hotel software."
        >
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="border-b-2 border-foreground pb-3 text-2xl font-semibold">A good fit if</h3>
              <ul>
                {goodFit.map((item) => (
                  <li key={item} className="flex items-start gap-3 border-b border-border py-4 leading-relaxed text-muted-foreground">
                    <Check size={20} className="mt-0.5 flex-none text-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="border-b-2 border-foreground pb-3 text-2xl font-semibold">Probably not, if</h3>
              <ul>
                {wrongFit.map((item) => (
                  <li key={item} className="flex items-start gap-3 border-b border-border py-4 leading-relaxed text-muted-foreground">
                    <X size={20} className="mt-0.5 flex-none" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section id="faq" title="Frequently asked questions">
          <div className="space-y-12">
            {faqGroups.map((group) => (
              <div key={group.title}>
                <h3 className="border-b-2 border-foreground pb-3 text-2xl font-semibold">{group.title}</h3>
                {group.items.map((faq) => {
                  const isOpen = openFaq === faq.question;
                  const Icon = isOpen ? Minus : Plus;
                  return (
                    <div key={faq.question} className="border-b border-border">
                      <button
                        type="button"
                        className="flex w-full items-center justify-between gap-4 py-5 text-left text-lg font-medium leading-snug hover:text-primary"
                        onClick={() => setOpenFaq(isOpen ? null : faq.question)}
                        aria-expanded={isOpen}
                      >
                        {faq.question}
                        <Icon size={20} className="flex-none text-primary" aria-hidden="true" />
                      </button>
                      {/* Always in the DOM (hidden when collapsed) so crawlers
                          and LLMs see the answers in the SSR HTML. */}
                      <div className={isOpen ? "pb-6 pr-9" : "hidden"}>
                        <p className="leading-relaxed text-muted-foreground">{faq.answer}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="mt-14 border border-border bg-card p-5 sm:p-8">
            <h2 className="text-2xl font-semibold">Are you an OTA?</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              OTAs connect through{" "}
              <a href={OPEN_CHANNEL_URL} className="text-link">Open Channel</a>{" "}
              for ${OPEN_CHANNEL_FEE} a year, with no property fees.
            </p>
          </div>
        </Section>
      </main>

      <section className="mt-8 bg-primary py-16 text-white lg:py-20">
        <div className="container mx-auto grid gap-8 px-4 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-6">
          <div className="lg:col-span-6">
            <h2 className={heading}>Test before you pay</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white">
              Build and certify your integration in the free sandbox. You start paying when you subscribe after
              certification.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-6 lg:justify-end">
            <a href="https://staging.channex.io/" className="btn-signal px-4 sm:px-6">Create a free staging account</a>
            <Link to="/contact" className="btn-ghost-light">Talk to us</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Pricing;
