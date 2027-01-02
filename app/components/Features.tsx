import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Copy } from "lucide-react";
import { Link } from "react-router";
import { CHANNEL_API_URL, DATA_HANDLING_DESCRIPTION, WHITE_LABEL_DESCRIPTION, AI_BUILD_TITLE, AI_BUILD_DESCRIPTION, AI_SKILL_URL, SYNC_DESCRIPTION } from "@/data/integration-copy";

const outbound = ["Availability", "Rates", "Restrictions"];
const inbound = ["Reservations", "Modifications", "Cancellations"];

const details = [
  {
    title: "Wholesale only",
    description: "We sell through software, never direct to hotels. Whether you're a PMS vendor or a hotel group building in-house, we're never competing with you.",
  },
  {
    title: "Data handling",
    description: DATA_HANDLING_DESCRIPTION,
    link: { href: "/policy#security", label: "Read the security policy" },
  },
  {
    title: "Real-time analytics",
    description: "Monitor channel errors, booking performance, and system health with detailed dashboards and alerts.",
  },
];

// The common connection flow from the Channel API docs (CHANNEL_API_URL).
const setupSteps = [
  { screen: "Choose a booking channel", calls: ["GET /channels/list"] },
  { screen: "Enter the hotel ID and test it", calls: ["POST /channels/test_connection"] },
  { screen: "Match rooms and rates", calls: ["POST /channels/mapping_details", "POST /channels"] },
  { screen: "Go live", calls: ["POST /channels/{id}/activate"] },
];

const CURL = `# Set CHANNEX_API_KEY to your staging API key.
# Run in your terminal or server environment.
curl --fail-with-body \\
  'https://staging.channex.io/api/v1/properties/' \\
  --header "user-api-key: $CHANNEX_API_KEY" \\
  --header 'Accept: application/json'`;

const WhiteLabel = () => (
  <div className="grid gap-10 border border-border bg-card p-5 sm:p-8 lg:grid-cols-12 lg:p-12">
    <div className="lg:col-span-5">
      <h3 className="text-3xl font-semibold leading-tight lg:text-4xl">White-label through the API</h3>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{WHITE_LABEL_DESCRIPTION}</p>
      <p className="mt-4 leading-relaxed text-muted-foreground">
        You decide how connecting a channel looks and works, and you keep the customer relationship. The Channel and
        Mapping API is included in the plan.
      </p>
      <a href={CHANNEL_API_URL} target="_blank" rel="noopener noreferrer" className="text-link mt-6 inline-block">
        Read the Channel API docs
      </a>
    </div>

    <figure className="min-w-0 lg:col-span-7">
      <div className="hidden grid-cols-[minmax(0,5fr)_minmax(0,7fr)] text-sm font-semibold sm:grid" aria-hidden="true">
        <p className="border-l-2 border-t-2 border-foreground px-4 py-3">What your users do in your PMS</p>
        <p className="bg-ink px-4 py-3 text-white">What your PMS calls in Channex</p>
      </div>
      <p className="mb-3 text-sm font-semibold sm:hidden">What your users do in your PMS, and the Channex API calls behind each step</p>
      <ol className="border-2 border-foreground sm:border-0">
        {setupSteps.map(({ screen, calls }, i) => (
          <li key={screen} className={`grid sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] ${i === setupSteps.length - 1 ? "sm:[&>p]:border-b-2" : ""}`}>
            <p className="flex items-center gap-3 border-foreground px-4 py-4 font-medium sm:border-l-2 sm:border-t sm:py-5">
              <span className="flex h-7 w-7 flex-none items-center justify-center bg-signal text-sm font-semibold text-ink">{i + 1}</span>
              {screen}
            </p>
            <ul aria-label="Channex API calls" className="flex flex-col justify-center gap-1.5 bg-ink px-4 py-4 font-mono text-[13px] leading-snug text-white sm:border-t sm:border-white/15">
              {calls.map((call) => {
                const [method, path] = call.split(" ");
                return (
                  <li key={call} className="break-words">
                    <span className="text-signal">{method}</span> {path}
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 text-sm leading-relaxed text-muted-foreground">
        A simplified example. The exact steps vary by channel, and the property still authorizes the connection on the
        OTA side.
      </figcaption>
    </figure>
  </div>
);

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

          <WhiteLabel />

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
