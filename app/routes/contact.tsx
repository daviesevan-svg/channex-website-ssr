import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactSection from "@/components/Contact";
import { INTEGRATION_GUIDE_PATH } from "@/data/integration-copy";
import { pageMeta } from "@/lib/seo";
import { contactSchema, submitEnquiry } from "@/lib/contact.server";
import { verifyTurnstile } from "@/lib/turnstile.server";
import type { Route } from "./+types/contact";

// The form on every page posts here. Always returns a plain result object:
// React Router hands it to the component as `actionData` for a document POST
// (no JS — the browser lands on /contact showing the outcome) and as
// `fetcher.data` for a JS submission, so one code path covers both.
export async function action({ request }: Route.ActionArgs) {
  const form = await request.formData();

  const parsed = contactSchema.safeParse({
    firstName: form.get("firstName") ?? "",
    lastName: form.get("lastName") ?? "",
    email: form.get("email") ?? "",
    company: form.get("company") ?? "",
    message: form.get("message") ?? "",
    // Left undefined when absent, so older cached pages still go through.
    enquiryType: form.get("enquiryType") ?? undefined,
    propertyRange: form.get("propertyRange") || undefined,
    botField: form.get("botField") ?? "",
  });

  if (!parsed.success) {
    // A filled honeypot is a bot: report success so it doesn't retry, drop it.
    if (String(form.get("botField") ?? "") !== "") {
      return { ok: true as const };
    }
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "");
      if (key && !errors[key]) errors[key] = issue.message;
    }
    const values = Object.fromEntries(
      ["firstName", "lastName", "email", "company", "message", "enquiryType", "propertyRange"].map((k) => [k, String(form.get(k) ?? "")]),
    );
    return { ok: false as const, errors, values };
  }

  const ip = request.headers.get("cf-connecting-ip");
  const turnstile = await verifyTurnstile(String(form.get("cf-turnstile-response") ?? ""), ip);

  const result = await submitEnquiry(parsed.data, {
    source: request.headers.get("referer") ?? "/contact",
    country: request.headers.get("cf-ipcountry"),
    userAgent: request.headers.get("user-agent"),
    origin: request.headers.get("origin"),
    host: new URL(request.url).host,
    ip,
    turnstile,
  });

  // Spam is quarantined, not rejected — report success so a bot has no signal
  // to adapt to, exactly as the honeypot branch above does.
  if (result.spam) return { ok: true as const };

  // Stored OR emailed is enough to promise a reply. Neither means we lost it,
  // so say so rather than showing a success message that isn't true.
  const delivered = result.stored || result.emailed;
  return delivered ? { ok: true as const } : { ok: false as const, failed: true as const };
}

export const meta: Route.MetaFunction = ({ location }) =>
  pageMeta(
    {
      title: "Contact Sales | Channel Manager API for PMS",
      description: "Talk to Channex about our white-label channel manager API for PMS providers.",
    },
    location,
  );

const commonNeeds = [
  {
    need: "Questions about cost?",
    label: "Pricing FAQ",
    detail: "When charges start, what gets billed and how to cancel.",
    href: "/pricing#faq",
  },
  {
    need: "Planning your build?",
    label: "Integration guide",
    detail: "Each step from scoping to your first live property.",
    href: INTEGRATION_GUIDE_PATH,
  },
  {
    need: "Already a customer?",
    label: "Help Center",
    detail: "Get help with your Channex account.",
    href: "https://help.channex.io/en/",
  },
];

const needClass = "group flex h-full flex-col gap-1 py-5";

const Contact = ({ actionData }: Route.ComponentProps) => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* `result` carries the outcome of a no-JS document POST; with JS
            the form reads its own fetcher instead. */}
        <ContactSection asPage result={actionData}>
          <section aria-labelledby="common-needs" className="mt-14 lg:mt-16">
            <h2 id="common-needs" className="text-2xl font-semibold sm:text-3xl">Looking for a quick answer?</h2>
            <ul className="mt-6 grid border-t-2 border-foreground md:grid-cols-3">
              {commonNeeds.map(({ need, label, detail, href }) => {
                const external = href.startsWith("https://");
                const Icon = external ? ArrowUpRight : ArrowRight;
                const content = (
                  <>
                    <span className="text-sm font-medium text-muted-foreground">{need}</span>
                    <span className="flex items-center gap-1.5 font-display text-xl font-semibold leading-snug group-hover:text-primary">
                      {label} <Icon size={18} aria-hidden="true" className="flex-none text-primary" />
                    </span>
                    <span className="leading-relaxed text-muted-foreground">{detail}</span>
                  </>
                );
                return (
                  <li key={href} className="border-b border-border md:border-l md:px-6 md:first:border-l-0 md:first:pl-0 md:last:pr-0 lg:px-8">
                    {external ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" className={needClass}>{content}</a>
                    ) : (
                      <Link to={href} className={needClass}>{content}</Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        </ContactSection>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
