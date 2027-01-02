import { Linkedin, Mail } from "lucide-react";
import { Link } from "react-router";

const linkClass = "text-white/70 transition-colors hover:text-white";

const External = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <li><a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>{children}</a></li>
);

const Column = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div>
    <h3 className="mb-4 font-sans text-sm font-semibold tracking-normal text-white">{title}</h3>
    <ul className="space-y-2.5 text-[15px]">{children}</ul>
  </div>
);

const Footer = () => {
  return (
    <footer className="bg-ink text-white">
      <div className="container mx-auto px-4 pb-10 pt-16 lg:px-6 lg:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img
                src="/lovable-uploads/channex-logo-mark.webp"
                alt="Channex logo"
                width={32}
                height={32}
                loading="lazy"
                className="w-8 h-8 rounded-md object-contain"
              />
              <span className="font-display text-2xl font-semibold tracking-tight">Channex</span>
            </Link>
            <p className="mt-4 max-w-xs leading-relaxed text-white/70">
              White-label channel manager API for PMS vendors and in-house hotel systems.
            </p>
            <div className="mt-6 flex gap-2">
              <a
                href="https://www.linkedin.com/company/channex-io/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-white/25 text-white/80 transition-colors hover:border-white hover:text-white"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="mailto:hello@channex.io"
                aria-label="Email us"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-white/25 text-white/80 transition-colors hover:border-white hover:text-white"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <Column title="Product">
              <li><Link to="/integration-guide" className={linkClass}>Integration Guide</Link></li>
              <li><Link to="/connect-first-property" className={linkClass}>Connect Your First Property</Link></li>
              <External href="https://docs.channex.io/">API Documentation</External>
              <li><Link prefetch="intent" to="/integrations" className={linkClass}>Integrations</Link></li>
              <li><Link prefetch="intent" to="/pricing" className={linkClass}>Pricing</Link></li>
              <External href="https://staging.channex.io/">Staging Environment</External>
              <External href="https://status.channex.io/">Status Page</External>
            </Column>
          </div>
          <div className="lg:col-span-2">
            <Column title="Company">
              <li><Link prefetch="intent" to="/about" className={linkClass}>About Us</Link></li>
              <li><Link prefetch="intent" to="/blog" className={linkClass}>Blog</Link></li>
              <li><Link prefetch="intent" to="/contact" className={linkClass}>Contact</Link></li>
            </Column>
          </div>
          <div className="lg:col-span-2">
            <Column title="Support">
              <External href="https://help.channex.io/en/">Help Center</External>
              <li><a href="/llms.txt" className={linkClass}>LLMs.txt</a></li>
            </Column>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/15 pt-6 text-sm text-white/70 md:flex-row md:items-center md:justify-between">
          <p>© {__BUILD_YEAR__} Channex. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="/policy#terms" className={linkClass}>Terms of Service</a>
            <a href="/privacy" className={linkClass}>Privacy Policy</a>
            <a href="/policy#security" className={linkClass}>Security Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
