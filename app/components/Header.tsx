import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router";

const links: { to: string; label: string; external?: boolean }[] = [
  { to: "/features", label: "Features" },
  { to: "/integrations", label: "Integrations" },
  { to: "/pricing", label: "Pricing" },
  { to: "/start-integration", label: "Start Integration" },
  { to: "https://docs.channex.io/", label: "Docs", external: true },
  { to: "/blog", label: "Blog" },
  { to: "/about", label: "About" },
];

const navClass = (isActive: boolean) =>
  `whitespace-nowrap text-[15px] font-medium underline-offset-8 decoration-2 transition-colors hover:text-primary ${
    isActive ? "text-primary underline" : "text-foreground"
  }`;

const mobileClass = (isActive: boolean) =>
  `block border-b border-border py-3.5 font-display text-2xl font-medium ${isActive ? "text-primary" : ""}`;

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMobileMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border">
      <div className="container mx-auto px-4 lg:px-6 h-16 flex items-center justify-between gap-4 xl:gap-6">
        <Link prefetch="intent" to="/" className="flex shrink-0 items-center gap-2.5">
          {/* 96px source for a 32px slot — covers 3x displays with nothing to
              spare. The old asset was a 130px PNG. */}
          <img
            src="/lovable-uploads/channex-logo-mark.webp"
            alt="Channex logo"
            width={32}
            height={32}
            className="w-8 h-8 rounded-md object-contain"
          />
          <span className="font-display text-2xl font-semibold tracking-tight text-foreground">Channex</span>
        </Link>

        <nav aria-label="Main" className="hidden lg:flex items-center gap-5 xl:gap-8">
          {links.map(({ to, label, external }) =>
            external ? (
              <a key={to} href={to} target="_blank" rel="noopener noreferrer" className={navClass(false)}>
                {label}
              </a>
            ) : (
              <NavLink key={to} prefetch="intent" to={to} className={({ isActive }) => navClass(isActive)}>
                {label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="hidden lg:flex shrink-0 items-center gap-4 xl:gap-5">
          <a
            href="https://app.channex.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[15px] font-medium hover:text-primary transition-colors"
          >
            Login
          </a>
          <Link
            prefetch="intent"
            to="/contact"
            className="inline-flex h-10 items-center whitespace-nowrap rounded-md bg-ink px-4 text-[15px] font-semibold text-white transition-colors hover:bg-primary"
          >
            Contact Sales
          </Link>
        </div>

        <button
          type="button"
          className="lg:hidden -mr-2 p-2"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div id="mobile-menu" className="lg:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto bg-background border-y border-border">
          <nav aria-label="Mobile" className="container mx-auto px-4 pb-6">
            {links.map(({ to, label, external }) =>
              external ? (
                <a
                  key={to}
                  href={to}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={mobileClass(false)}
                >
                  {label}
                </a>
              ) : (
                <NavLink
                  key={to}
                  prefetch="intent"
                  to={to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) => mobileClass(isActive)}
                >
                  {label}
                </NavLink>
              ),
            )}
            <div className="grid grid-cols-2 gap-3 pt-6">
              <a href="https://app.channex.io/" target="_blank" rel="noopener noreferrer" className="btn-outline">
                Login
              </a>
              <Link prefetch="intent" to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="btn-primary">
                Contact Sales
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
