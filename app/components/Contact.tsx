import { Fragment, type ComponentProps, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { SUPPORT_HOURS, SUPPORT_NOTE } from "@/data/integration-copy";
import ContactForm from "./ContactForm";
import LiveChatButton from "./LiveChatButton";

interface Props {
  /** Renders as the main content of /contact rather than a homepage section.
   *  Below `lg` the form then sits between the intro and the contact details. */
  asPage?: boolean;
  /** Outcome of a no-JS form submission, passed in by the /contact route. */
  result?: ComponentProps<typeof ContactForm>["result"];
  /** Extra content shown below the contact details and form. */
  children?: ReactNode;
}

const Row = ({ label, labelClass = "", children }: { label: string; labelClass?: string; children: ReactNode }) => (
  <div className="grid gap-1 py-5 sm:grid-cols-[10rem_1fr] sm:gap-4">
    <dt className={`font-semibold ${labelClass}`}>{label}</dt>
    <dd>{children}</dd>
  </div>
);

const Contact = ({ asPage = false, result, children }: Props) => {
  const Heading = asPage ? "h1" : "h2";
  const Intro = asPage ? "div" : Fragment;

  return (
    <section
      id="contact"
      className={asPage ? "pb-16 pt-28 lg:pb-24 lg:pt-36" : "border-t border-border bg-secondary/50 py-16 lg:py-28"}
    >
      <div className="container mx-auto px-4 lg:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className={asPage ? "max-lg:contents lg:col-span-6" : "lg:col-span-6"}>
            <Intro>
              {asPage && <p className="eyebrow mb-5">Contact</p>}
              <Heading className="section-title">Ready to get started?</Heading>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Join hundreds of PMS providers and in-house teams already using Channex to connect their properties
                worldwide. Our technical team is ready to help you integrate Channex with your PMS.
              </p>
            </Intro>

            <dl className={`${asPage ? "max-lg:order-last lg:mt-10" : "mt-10"} max-w-xl divide-y divide-border border-y border-border`}>
              <Row label="Email us">
                <a href="mailto:hello@channex.io" className="text-link">hello@channex.io</a>
                <p className="mt-1 text-sm text-muted-foreground">{SUPPORT_HOURS}</p>
              </Row>
              <Row label="Live chat" labelClass="mb-1 sm:mb-0 sm:pt-2">
                <LiveChatButton />
                <p className="mt-3">{SUPPORT_HOURS}</p>
                <p className="mt-1 text-sm text-muted-foreground">{SUPPORT_NOTE}</p>
              </Row>
              <Row label="Self-service">
                <a href="https://staging.channex.io/" target="_blank" rel="noopener noreferrer" className="text-link inline-flex items-center gap-1">
                  Access staging environment <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <p className="mt-1 text-sm text-muted-foreground">
                  Ready to start immediately? Access our staging environment and begin testing your integration today.
                </p>
              </Row>
            </dl>
          </div>

          <div className="lg:col-span-6">
            <ContactForm result={result} />
          </div>
        </div>
        {children}
      </div>
    </section>
  );
};

export default Contact;
