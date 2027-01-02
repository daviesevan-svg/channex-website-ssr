import { Linkedin, Mail } from "lucide-react";
import { Link } from "react-router";

const linkClass = "text-white/70 transition-colors hover:text-white";

const columns: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Product",
    links: [
      { href: "/features", label: "Features" },
      { href: "/integrations", label: "Integrations" },
      { href: "/pricing", label: "Pricing" },
      { href: "/start-integration", label: "Start integration" },
    ],
  },
  {
    title: "Developers",
    links: [
      { href: "https://docs.channex.io/", label: "API documentation" },
      { href: "/integration-guide", label: "Integration guide" },
      { href: "https://staging.channex.io/", label: "Staging environment" },
      { href: "https://docs.channex.io/changelog", label: "Changelog" },
      { href: "https://docs.channex.io/upcoming-changes", label: "Upcoming API changes" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "https://help.channex.io/en/", label: "Help center" },
      { href: "https://status.channex.io/", label: "Status page" },
      { href: "/trust", label: "Trust & reliability" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About us" },
      { href: "/blog", label: "Blog" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

const legalLinks = [
  { href: "/terms", label: "Terms of service" },
  { href: "/privacy", label: "Privacy policy" },
  { href: "/security", label: "Security policy" },
  { href: "/acceptable-use", label: "Acceptable use policy" },
];

const FooterLink = ({ href, label }: { href: string; label: string }) =>
  href.startsWith("/") ? (
    <Link prefetch="intent" to={href} className={linkClass}>{label}</Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>{label}</a>
  );

const Footer = () => {
  return (
    <footer className="bg-ink text-white">
      <div className="container mx-auto px-4 pb-10 pt-16 lg:px-6 lg:pt-20">
        <div className="grid gap-10 xl:grid-cols-[15rem_minmax(0,1fr)]">
          <div className="md:grid md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-x-6 xl:block">
            <Link to="/" className="inline-flex items-center gap-2.5 justify-self-start">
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
            <p className="mt-4 max-w-xs md:col-start-1 md:max-w-md xl:max-w-xs leading-relaxed text-white/70">
              White-label channel manager API for PMS vendors and in-house hotel systems.
            </p>
            <div className="mt-6 flex gap-2 md:col-start-2 md:row-span-2 md:row-start-1 md:mt-0 xl:mt-6">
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

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {columns.map(({ title, links }) => (
              <div key={title}>
                <h3 className="mb-4 font-sans text-sm font-semibold tracking-normal text-white">{title}</h3>
                <ul className="space-y-2.5 text-[15px]">
                  {links.map((link) => (
                    <li key={link.href}><FooterLink {...link} /></li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/15 pt-6 text-sm text-white/70 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <p>© {__BUILD_YEAR__} Channex. All rights reserved.</p>
            <a href="/llms.txt" className="text-xs text-white/50 transition-colors hover:text-white">llms.txt</a>
          </div>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
            {legalLinks.map(({ href, label }) => (
              <a key={href} href={href} className={linkClass}>{label}</a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
