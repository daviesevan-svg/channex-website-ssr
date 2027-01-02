import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useFetcher, useRouteLoaderData } from "react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, ArrowUpRight, CheckCircle, AlertCircle, ChevronDown } from "lucide-react";
import { ENQUIRY_TYPES, PROPERTY_RANGES, findEnquiryType, type EnquiryType } from "@/data/contact";
import { INTEGRATION_GUIDE_PATH } from "@/data/integration-copy";

// Posts to the /contact action (see routes/contact.tsx), so the same form works
// on the homepage and the contact page. Validation lives on the server —
// browser `required`/`type=email` catch the obvious cases first, but the server
// is authoritative, and its messages render below the relevant field.

const SALES_EMAIL = "hello@channex.io";
const SUPPORT_EMAIL = "support@channex.io";
const HELP_CENTER_URL = "https://help.channex.io/en/";
const OTA_DOCS_URL = "https://docs.channex.io/for-ota/intro";

// --- Turnstile ---------------------------------------------------------------
// Loaded on first interaction with the form rather than on page load. This form
// sits on the homepage, so loading Cloudflare's script eagerly would put a
// third-party request on the critical path of the site's most important page
// for the vast majority of visitors who never type anything. Arming on focus
// also means the token is being fetched while the visitor fills the fields in,
// so it has normally arrived well before they press Send.

const TURNSTILE_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

interface TurnstileApi {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  remove: (id: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

/** Injects the script at most once per page, whichever form arms first. */
let scriptPromise: Promise<void> | null = null;
function loadTurnstile(): Promise<void> {
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise<void>((resolve, reject) => {
    if (window.turnstile) return resolve();
    const script = document.createElement("script");
    script.src = TURNSTILE_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("turnstile script failed to load"));
    document.head.appendChild(script);
  });
  return scriptPromise;
}

interface ActionData {
  ok: boolean;
  errors?: Record<string, string>;
  values?: Record<string, string>;
  failed?: boolean;
}

const fieldClass = "bg-white";
const labelClass = "text-sm font-medium text-foreground";
const selectClass =
  "block h-10 w-full appearance-none rounded-md border border-input bg-white py-2 pl-3 pr-9 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm";

// Opens in a new tab so anything already typed into the form is kept.
const GuidanceLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-link inline-flex items-center gap-1">
    {children} <ArrowUpRight size={16} aria-hidden="true" />
  </a>
);

const supportLink = (
  <a href={`mailto:${SUPPORT_EMAIL}`} className="text-link">
    {SUPPORT_EMAIL}
  </a>
);

// Points visitors who are better served elsewhere in the right direction. The
// form stays open to them either way.
const GUIDANCE: Partial<Record<EnquiryType, { title: string; body: ReactNode; link: ReactNode }>> = {
  owner: {
    title: "Channex probably isn't the right fit",
    body: "Channex is an API for teams that build hotel software. There's no no-code option and we don't sell direct to hotels. To connect your own property, look for a PMS that already works with Channex.",
    link: <GuidanceLink href="/integrations">Browse the PMS directory</GuidanceLink>,
  },
  customer: {
    title: "Get help with your account",
    body: (
      <>
        This form goes to our sales team. For support, check the Help Center, use the live chat on this site or
        email {supportLink}.
      </>
    ),
    link: <GuidanceLink href={HELP_CENTER_URL}>Open the Help Center</GuidanceLink>,
  },
  ota: {
    title: "Connecting your channel to Channex",
    body: "Our docs for OTAs explain the two ways to connect: the Open Channel API, where we push availability and rates to you, and the Shopping API, where you pull them in real time.",
    link: <GuidanceLink href={OTA_DOCS_URL}>Read the OTA docs</GuidanceLink>,
  },
};

// What to do while waiting for a reply. Visitors with guidance above get that
// same link, because staging is meant for teams building an integration.
const NEXT_STEP: Partial<Record<EnquiryType, string>> = {
  owner: "In the meantime, you can look for a PMS that already works with Channex.",
  customer: "In the meantime, the Help Center may have your answer.",
  ota: "In the meantime, our OTA docs explain how channels connect to Channex.",
};

const nextStepClass = "h-auto min-h-12 whitespace-normal px-4 py-2 leading-snug";

const NextStep = ({ type }: { type?: EnquiryType }) => {
  const guidance = type && GUIDANCE[type];
  return (
    <div className="!mt-6 space-y-4 border-t border-border pt-6">
      {type && guidance ? (
        <>
          <p className="text-muted-foreground">{NEXT_STEP[type]}</p>
          <p>{guidance.link}</p>
        </>
      ) : (
        <>
          <p className="text-muted-foreground">
            You can start testing while you wait. Staging is free and needs no sales call or card.
          </p>
          <div className="mx-auto grid max-w-xs gap-3">
            <a href="https://staging.channex.io/" target="_blank" rel="noopener noreferrer" className={nextStepClass + " btn-primary"}>
              Create a free staging account
            </a>
            <Link to={INTEGRATION_GUIDE_PATH} className={nextStepClass + " btn-outline"}>
              Read the integration guide
            </Link>
          </div>
        </>
      )}
    </div>
  );
};

interface Props {
  /** Result of a document POST (no JS), passed in by the /contact route. */
  result?: ActionData;
}

const ContactForm = ({ result }: Props) => {
  const fetcher = useFetcher<ActionData>();
  // fetcher.data covers the JS path; `result` the no-JS one.
  const data = fetcher.data ?? result;
  const busy = fetcher.state !== "idle";
  const errors = data?.errors ?? {};
  const prev = data?.values ?? {};

  // Public Turnstile key, supplied by the root loader. Null when Turnstile
  // isn't configured, in which case no widget renders and nothing is loaded.
  const rootData = useRouteLoaderData("root") as { turnstileSiteKey?: string | null } | undefined;
  const siteKey = rootData?.turnstileSiteKey ?? null;

  const [enquiryType, setEnquiryType] = useState(prev.enquiryType ?? "");
  const typeRef = useRef<HTMLSelectElement>(null);
  const selectedType = findEnquiryType(enquiryType);
  const guidance = selectedType && GUIDANCE[selectedType.value];

  // Picks up a choice made before hydration, or restored by the browser.
  useEffect(() => {
    if (typeRef.current) setEnquiryType(typeRef.current.value);
  }, []);

  const [armed, setArmed] = useState(false);
  const [token, setToken] = useState("");
  const widgetRef = useRef<HTMLDivElement>(null);

  // Arms on the first focus or input anywhere in the form.
  const arm = () => {
    if (siteKey) setArmed(true);
  };

  useEffect(() => {
    if (!armed || !siteKey || !widgetRef.current) return;
    let widgetId: string | undefined;
    let cancelled = false;

    loadTurnstile()
      .then(() => {
        if (cancelled || !widgetRef.current || !window.turnstile) return;
        widgetId = window.turnstile.render(widgetRef.current, {
          sitekey: siteKey,
          // Stay out of the way unless a challenge is actually needed.
          appearance: "interaction-only",
          // We render the hidden field ourselves so there is exactly one
          // cf-turnstile-response in the form and its value is predictable.
          "response-field": false,
          callback: (value: string) => setToken(value),
          "expired-callback": () => setToken(""),
          "error-callback": () => setToken(""),
        });
      })
      .catch(() => {
        // Script blocked or offline. Submitting is still allowed: the server
        // stores the enquiry and flags it rather than losing it.
        console.warn("contact form: Turnstile unavailable, submitting without a token");
      });

    return () => {
      cancelled = true;
      if (widgetId && window.turnstile) window.turnstile.remove(widgetId);
    };
  }, [armed, siteKey]);

  // The confirmation is shorter than the form, so bring it back into view.
  const sentRef = useRef<HTMLDivElement>(null);
  const sent = fetcher.data?.ok;
  useEffect(() => {
    const card = sentRef.current;
    if (sent && card && card.getBoundingClientRect().top < 80) card.scrollIntoView({ block: "start" });
  }, [sent]);

  if (data?.ok) {
    return (
      <Card ref={sentRef} className="border-foreground">
        <CardContent className="p-6 sm:p-8 space-y-4 text-center">
          <CheckCircle className="mx-auto h-12 w-12 text-primary" />
          <h3 className="text-2xl font-semibold text-foreground">Thanks — message sent</h3>
          <p className="text-muted-foreground">
            We've got your enquiry and will reply within one business day. If it's urgent, email us
            directly at{" "}
            <a className="text-primary underline" href={`mailto:${SALES_EMAIL}`}>
              {SALES_EMAIL}
            </a>
            .
          </p>
          <NextStep type={selectedType?.value} />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-foreground">
      <CardContent className="p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <h3 className="text-2xl font-semibold text-foreground">Start Your Integration</h3>
          <p className="text-muted-foreground">
            Get in touch with our team to begin your channel manager integration.
          </p>
        </div>

        {data?.failed && (
          <div className="flex gap-3 rounded-lg border border-destructive/40 bg-destructive/5 p-4">
            <AlertCircle className="mt-0.5 h-5 w-5 flex-none text-destructive" />
            <p className="text-sm text-foreground">
              Sorry — we couldn't send that just now. Please email us directly at{" "}
              <a className="text-primary underline" href={`mailto:${SALES_EMAIL}`}>
                {SALES_EMAIL}
              </a>{" "}
              so your message isn't lost.
            </p>
          </div>
        )}

        <fetcher.Form
          method="post"
          action="/contact"
          className="space-y-4"
          // Capture phase, so focusing or typing in any field arms Turnstile.
          onFocusCapture={arm}
          onInputCapture={arm}
          onChangeCapture={arm}
        >
          {/* Honeypot: hidden from people and assistive tech; bots fill it. */}
          <div className="absolute h-0 w-0 overflow-hidden" aria-hidden="true">
            <label htmlFor="botField">Leave this field empty</label>
            <input id="botField" name="botField" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          {siteKey && <input type="hidden" name="cf-turnstile-response" value={token} />}

          <div>
            <div className="space-y-2">
              <label className={labelClass} htmlFor="enquiryType">Which best describes you? *</label>
              <div className="relative">
                <select
                  ref={typeRef}
                  id="enquiryType"
                  name="enquiryType"
                  required
                  defaultValue={prev.enquiryType ?? ""}
                  onChange={(e) => setEnquiryType(e.target.value)}
                  className={`${selectClass} ${selectedType ? "text-foreground" : "text-muted-foreground"}`}
                  disabled={busy}
                  aria-invalid={errors.enquiryType ? true : undefined}
                >
                  <option value="" disabled>Choose one</option>
                  {ENQUIRY_TYPES.map((type) => (
                    <option key={type.value} value={type.value} className="text-foreground">
                      {type.label}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} aria-hidden="true" className="pointer-events-none absolute right-3 top-3 text-muted-foreground" />
              </div>
              {errors.enquiryType && <p className="text-sm text-destructive">{errors.enquiryType}</p>}
            </div>

            {selectedType?.asksProperties && (
              <div className="mt-4 space-y-2">
                <label className={labelClass} htmlFor="propertyRange">
                  How many properties would you connect? <span className="font-normal text-muted-foreground">(optional)</span>
                </label>
                <div className="relative">
                  <select
                    id="propertyRange"
                    name="propertyRange"
                    defaultValue={prev.propertyRange ?? ""}
                    className={`${selectClass} text-foreground`}
                    disabled={busy}
                    aria-invalid={errors.propertyRange ? true : undefined}
                  >
                    <option value="">Choose a range</option>
                    {PROPERTY_RANGES.map((range) => (
                      <option key={range.value} value={range.value}>
                        {range.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={16} aria-hidden="true" className="pointer-events-none absolute right-3 top-3 text-muted-foreground" />
                </div>
                {errors.propertyRange && <p className="text-sm text-destructive">{errors.propertyRange}</p>}
              </div>
            )}

            {/* Always in the DOM so screen readers announce what appears in it. */}
            <div aria-live="polite">
              {guidance && (
                <div className="mt-4 space-y-2 border-l-4 border-signal bg-secondary/60 px-4 py-3 text-sm leading-relaxed">
                  <p className="font-semibold text-foreground">{guidance.title}</p>
                  <p className="text-foreground/80">{guidance.body}</p>
                  <p>{guidance.link}</p>
                  <p className="text-muted-foreground">You can still send us a message below.</p>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className={labelClass} htmlFor="firstName">First Name *</label>
              <Input
                id="firstName"
                name="firstName"
                required
                maxLength={80}
                defaultValue={prev.firstName}
                placeholder="John"
                className={fieldClass}
                disabled={busy}
                aria-invalid={errors.firstName ? true : undefined}
              />
              {errors.firstName && <p className="text-sm text-destructive">{errors.firstName}</p>}
            </div>
            <div className="space-y-2">
              <label className={labelClass} htmlFor="lastName">Last Name *</label>
              <Input
                id="lastName"
                name="lastName"
                required
                maxLength={80}
                defaultValue={prev.lastName}
                placeholder="Doe"
                className={fieldClass}
                disabled={busy}
                aria-invalid={errors.lastName ? true : undefined}
              />
              {errors.lastName && <p className="text-sm text-destructive">{errors.lastName}</p>}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className={labelClass} htmlFor="email">Company Email *</label>
            <Input
              id="email"
              name="email"
              type="email"
              required
              maxLength={200}
              defaultValue={prev.email}
              placeholder="john@company.com"
              className={fieldClass}
              disabled={busy}
              aria-invalid={errors.email ? true : undefined}
            />
            {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
          </div>

          <div className="space-y-2">
            <label className={labelClass} htmlFor="company">Company Name *</label>
            <Input
              id="company"
              name="company"
              required
              maxLength={160}
              defaultValue={prev.company}
              placeholder={selectedType && selectedType.value !== "vendor" ? "Your company" : "Your PMS Company"}
              className={fieldClass}
              disabled={busy}
              aria-invalid={errors.company ? true : undefined}
            />
            {errors.company && <p className="text-sm text-destructive">{errors.company}</p>}
          </div>
          </div>

          <div className="space-y-2">
            <label className={labelClass} htmlFor="message">Message *</label>
            <Textarea
              id="message"
              name="message"
              required
              minLength={10}
              maxLength={5000}
              rows={4}
              defaultValue={prev.message}
              placeholder={guidance ? "Write your message..." : "Tell us about your integration needs..."}
              className={`${fieldClass} resize-none`}
              disabled={busy}
              aria-invalid={errors.message ? true : undefined}
            />
            {errors.message && <p className="text-sm text-destructive">{errors.message}</p>}
          </div>

          {/* Turnstile renders here when armed. With appearance
              "interaction-only" it stays empty unless a visitor actually has to
              solve something, so it adds no visual weight in the normal case. */}
          {siteKey && <div ref={widgetRef} className="empty:hidden" />}

          <Button
            type="submit"
            className="w-full h-12 text-base"
            size="lg"
            disabled={busy}
          >
            {busy ? "Sending..." : "Send Message"}
            <ArrowRight size={16} className="ml-2" />
          </Button>

          <p className="text-center text-xs text-muted-foreground">
            Or email us directly at{" "}
            <a className="underline hover:text-foreground" href={`mailto:${SALES_EMAIL}`}>
              {SALES_EMAIL}
            </a>
          </p>
        </fetcher.Form>
      </CardContent>
    </Card>
  );
};

export default ContactForm;
