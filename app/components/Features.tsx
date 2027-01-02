import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Copy } from "lucide-react";
import { Link } from "react-router";
import { AI_BUILD_TITLE, AI_BUILD_DESCRIPTION, AI_SKILL_URL, SYNC_DESCRIPTION } from "@/data/integration-copy";

const outbound = ["Availability", "Rates", "Restrictions"];
const inbound = ["Reservations", "Modifications", "Cancellations"];

const details = [
  {
    title: "Wholesale only",
    description: "We sell through software, never direct to hotels. Whether you're a PMS vendor or a hotel group building in-house, we're never competing with you.",
  },
  {
    title: "Enterprise security",
    description: "GDPR compliant, with activity logs and audit trails. Card handling designed in line with PCI DSS and processed by PCI DSS-certified providers.",
    link: { href: "/policy#security", label: "Read the security policy" },
  },
  {
    title: "Real-time analytics",
    description: "Monitor channel errors, booking performance, and system health with detailed dashboards and alerts.",
  },
];

const swatches = [
  { name: "Green", color: "#0F6B4F" },
  { name: "Red", color: "#B3261E" },
  { name: "Teal", color: "#0B6477" },
  { name: "Black", color: "#1C1C1C" },
];

const CURL = `# Set CHANNEX_API_KEY to your staging API key.
# Run in your terminal or server environment.
curl --fail-with-body \\
  'https://staging.channex.io/api/v1/properties/' \\
  --header "user-api-key: $CHANNEX_API_KEY" \\
  --header 'Accept: application/json'`;

const WhiteLabelDemo = () => {
  const [brand, setBrand] = useState("Your PMS");
  const [color, setColor] = useState(swatches[0].color);
  const name = brand.trim() || "Your PMS";
  const domain = name.toLowerCase().replace(/[^a-z0-9]+/g, "") || "yourpms";

  return (
    <div className="grid gap-10 bg-card border border-border p-5 sm:p-8 lg:grid-cols-12 lg:p-12">
      <div className="flex flex-col lg:col-span-5">
        <h3 className="text-3xl font-semibold leading-tight lg:text-4xl">Full white-label</h3>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Your brand everywhere. No 'Powered by' badges. Custom domains supported. You own the relationship.
        </p>
        <div className="mt-8">
          <label htmlFor="brand-demo" className="text-sm font-semibold">Try your product name</label>
          <div className="mt-2 flex flex-wrap items-center gap-4">
            <input
              id="brand-demo"
              value={brand}
              maxLength={24}
              autoComplete="off"
              onChange={(e) => setBrand(e.target.value)}
              onFocus={(e) => e.target.select()}
              className="h-11 min-w-0 flex-1 basis-40 rounded-md border border-input bg-white px-3 text-base"
            />
            <div role="group" aria-label="Brand colour" className="flex gap-2">
              {swatches.map((s) => (
                <button
                  key={s.color}
                  type="button"
                  aria-label={s.name}
                  aria-pressed={color === s.color}
                  onClick={() => setColor(s.color)}
                  style={{ backgroundColor: s.color }}
                  className={`h-8 w-8 rounded-md ${color === s.color ? "ring-2 ring-foreground ring-offset-2" : ""}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <figure className="min-w-0 overflow-hidden rounded-lg border border-border lg:col-span-7">
        <div className="truncate border-b border-border bg-muted px-4 py-2 font-mono text-xs text-muted-foreground">
          channels.{domain}.com
        </div>
        <div className="flex items-center gap-3 px-4 py-4 text-white transition-colors" style={{ backgroundColor: color }}>
          <span aria-hidden="true" className="flex h-8 w-8 flex-none items-center justify-center rounded-sm bg-white font-display text-lg font-bold" style={{ color }}>
            {name[0].toUpperCase()}
          </span>
          <span className="truncate font-display text-2xl font-semibold">{name}</span>
        </div>
        <div className="p-4 sm:p-6">
          <p className="font-semibold">Connected channels</p>
          <ul className="mt-3 divide-y divide-border border-y border-border text-sm">
            {["Booking.com", "Airbnb", "Expedia"].map((c) => (
              <li key={c} className="flex items-center justify-between py-3">
                <span className="font-medium">{c}</span>
                <span className="flex items-center gap-1.5 font-medium" style={{ color }}>
                  <Check size={16} aria-hidden="true" /> Connected
                </span>
              </li>
            ))}
          </ul>
          <figcaption className="mt-4 text-sm text-muted-foreground">Illustration. Channex runs underneath, out of sight.</figcaption>
        </div>
      </figure>
    </div>
  );
};

const Flow = ({ label, items, back }: { label: string; items: string[]; back?: boolean }) => {
  const Icon = back ? ArrowLeft : ArrowRight;
  return (
    <div className={`flex items-center gap-4 ${back ? "flex-row-reverse justify-between md:justify-start" : "justify-between md:justify-start"}`}>
      <div className={back ? "md:text-right" : ""}>
        <p className="text-sm text-muted-foreground">{label}</p>
        <ul className={`mt-2 flex flex-wrap gap-2 ${back ? "md:justify-end" : ""}`}>
          {items.map((item) => (
            <li key={item} className={`px-3 py-1.5 text-sm font-medium ${back ? "bg-signal/50" : "bg-accent text-accent-foreground"}`}>
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div aria-hidden="true" className={`flex flex-none items-center text-primary md:min-w-16 md:flex-1 ${back ? "flex-row-reverse" : ""}`}>
        <span className="hidden h-0.5 flex-1 bg-current md:block" />
        <Icon size={28} className={`flex-none rotate-90 md:rotate-0 ${back ? "md:-mr-2" : "md:-ml-2"}`} />
      </div>
    </div>
  );
};

const CopyButton = () => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CURL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access can be denied; the text stays selectable.
    }
  };
  return (
    <button type="button" onClick={copy} className="flex items-center gap-1.5 text-sm text-white/80 hover:text-white">
      {copied ? <Check size={15} /> : <Copy size={15} />}
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
};

const Features = () => {
  return (
    <>
      <section id="features" className="border-t border-border bg-secondary/50 py-16 lg:py-28">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h2 className="section-title lg:col-span-6">Everything you need to connect your PMS</h2>
            <p className="text-lg leading-relaxed text-muted-foreground lg:col-span-6">
              A complete channel manager API for anyone building hotel software — commercial PMS products and in-house
              systems alike. <Link prefetch="intent" to="/features" className="text-link">See all features</Link>
            </p>
          </div>

          <div className="my-12 grid gap-8 border-y-2 border-foreground py-8 lg:my-16 lg:grid-cols-12 lg:gap-10 lg:py-10">
            <div className="lg:col-span-5">
              <h3 className="text-3xl font-semibold leading-tight lg:text-4xl">Modern REST API</h3>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                {SYNC_DESCRIPTION} REST API, webhooks and a test sandbox included.
              </p>
            </div>
            <div className="flex flex-col justify-center gap-6 lg:col-span-7">
              <Flow label="From your PMS, through Channex, to the OTAs" items={outbound} />
              <div className="border-t border-border" />
              <Flow label="From the OTAs, through Channex, back to your PMS" items={inbound} back />
            </div>
          </div>

          <WhiteLabelDemo />

          <div className="mt-12 grid gap-8 md:grid-cols-3 lg:mt-16 lg:gap-10">
            {details.map(({ title, description, link }) => (
              <div key={title} className="border-t border-foreground pt-5">
                <h3 className="text-2xl font-semibold">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{description}</p>
                {link && <a href={link.href} className="text-link mt-3 inline-block">{link.label}</a>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="developers" className="bg-ink py-20 text-white lg:py-28">
        <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-12 lg:gap-10 lg:px-6">
          <div className="lg:col-span-6">
            <h2 className="section-title">Start integrating in minutes</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
              Create a free staging account, generate an API key, and run your first request. This example lists the Channex properties your key can access.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="https://docs.channex.io/api-v.1-documentation/api-reference" target="_blank" rel="noopener noreferrer" className="btn-signal">
                View Documentation
                <ArrowRight size={18} />
              </a>
              <a href="https://staging.channex.io/" target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
                Try Sandbox
              </a>
            </div>
            <div className="mt-12 max-w-xl border-t border-white/20 pt-6">
              <h3 className="text-2xl font-semibold">{AI_BUILD_TITLE}</h3>
              <p className="mt-3 leading-relaxed text-white/80">
                {AI_BUILD_DESCRIPTION} Use our integration skill for Claude Code alongside the API docs and the staging sandbox.
              </p>
              <a href={AI_SKILL_URL} className="mt-4 inline-block font-medium text-signal underline underline-offset-4 hover:text-white">
                Channex integration skill for Claude Code
              </a>
            </div>
          </div>

          <div className="min-w-0 self-center lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-white/15 bg-black/30">
              <div className="flex items-center justify-between border-b border-white/15 px-5 py-3">
                <span className="font-mono text-sm text-white/80">staging.channex.io</span>
                <CopyButton />
              </div>
              <pre className="overflow-x-auto whitespace-pre-wrap break-all p-5 sm:whitespace-pre sm:break-normal font-mono text-sm leading-7 text-white sm:p-6" tabIndex={0} aria-label="List staging properties using curl">
                <code>
                  <span className="text-white/60">{"# Set CHANNEX_API_KEY to your staging API key.\n# Run in your terminal or server environment.\n"}</span>
                  <span className="text-signal">curl</span>{" --fail-with-body \\\n  "}
                  <span className="text-sky-300">'https://staging.channex.io/api/v1/properties/'</span>{" \\\n  --header "}
                  <span className="text-sky-300">"user-api-key: $CHANNEX_API_KEY"</span>{" \\\n  --header "}
                  <span className="text-sky-300">'Accept: application/json'</span>
                </code>
              </pre>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-white/70">
              Returns JSON containing property records and pagination metadata. A new account with no properties returns an empty list. This request reads properties; it does not create OTA listings or connect channels.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Features;
