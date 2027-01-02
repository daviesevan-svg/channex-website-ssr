import { ArrowUpRight } from "lucide-react";
import { SUPPORT_HOURS, SUPPORT_NOTE } from "@/data/integration-copy";
import ContactForm from "./ContactForm";

const Contact = () => {
  return (
    <section id="contact" className="border-t border-border bg-secondary/50 py-20 lg:py-28">
      <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-12 lg:gap-10 lg:px-6">
        <div className="lg:col-span-6">
          <h2 className="section-title">Ready to get started?</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Join hundreds of PMS providers and in-house teams already using Channex to connect their properties
            worldwide. Our technical team is ready to help you integrate Channex with your PMS.
          </p>

          <dl className="mt-10 max-w-xl divide-y divide-border border-y border-border">
            <div className="grid gap-1 py-5 sm:grid-cols-[10rem_1fr] sm:gap-4">
              <dt className="font-semibold">Email us</dt>
              <dd>
                <a href="mailto:hello@channex.io" className="text-link">hello@channex.io</a>
                <p className="mt-1 text-sm text-muted-foreground">{SUPPORT_HOURS}</p>
              </dd>
            </div>
            <div className="grid gap-1 py-5 sm:grid-cols-[10rem_1fr] sm:gap-4">
              <dt className="font-semibold">Live chat</dt>
              <dd>
                {SUPPORT_HOURS}
                <p className="mt-1 text-sm text-muted-foreground">{SUPPORT_NOTE}</p>
              </dd>
            </div>
            <div className="grid gap-1 py-5 sm:grid-cols-[10rem_1fr] sm:gap-4">
              <dt className="font-semibold">Self-service</dt>
              <dd>
                <a href="https://staging.channex.io/" target="_blank" rel="noopener noreferrer" className="text-link inline-flex items-center gap-1">
                  Access staging environment <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <p className="mt-1 text-sm text-muted-foreground">
                  Ready to start immediately? Access our staging environment and begin testing your integration today.
                </p>
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-6">
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default Contact;
