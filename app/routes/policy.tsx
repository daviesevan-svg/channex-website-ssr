import { useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { pageMeta } from "@/lib/seo";
import PolicyContact from "@/components/policy/PolicyContact";
import { DPA_PATH, legacyPolicyAnchors, policies, TRUST_PATH } from "@/data/legal";
import type { Route } from "./+types/policy";

export const meta: Route.MetaFunction = ({ location }) =>
  pageMeta(
    {
      title: "Terms & Policies | Channex",
      description: "The Channex Customer Agreement, Privacy Policy, Security Policy and Acceptable Use Policy for Channex.io LTD, registered in England and Wales.",
    },
    location,
  );

// All four documents used to share this page. Fragments never reach the
// server, so old links such as /policy#terms are forwarded in the browser:
// before first paint on a full load, and in an effect after client navigation.
const forwardLegacyAnchor = `(function(){var m=${JSON.stringify(legacyPolicyAnchors)};var h=location.hash.slice(1).toLowerCase();if(Object.prototype.hasOwnProperty.call(m,h)){var t=m[h].split("#");location.replace(t[0]+location.search+(t[1]?"#"+t[1]:""));}})();`;

const entries = policies.flatMap(({ path, legacyAnchor, name, summary }) => {
  const entry = { href: path as string, id: legacyAnchor as string | undefined, name, summary };
  return path === "/terms"
    ? [entry, { href: DPA_PATH, id: undefined, name: "Data Protection Addendum", summary: "How we process personal data on your behalf. Section 21 of the Customer Agreement." }]
    : [entry];
});

const Policy = () => {
  const { hash, search } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const anchor = hash.slice(1).toLowerCase();
    if (!Object.prototype.hasOwnProperty.call(legacyPolicyAnchors, anchor)) return;
    const [pathname, fragment] = legacyPolicyAnchors[anchor].split("#");
    navigate({ pathname, search, hash: fragment ? `#${fragment}` : "" }, { replace: true });
  }, [hash, search, navigate]);

  return (
    <div className="min-h-screen bg-background">
      <script dangerouslySetInnerHTML={{ __html: forwardLegacyAnchor }} />
      <Header />
      <main className="container mx-auto max-w-4xl px-4 pb-20 pt-28 lg:px-6 lg:pt-32">
        <h1 className="text-4xl font-semibold leading-[1.05] tracking-[-0.025em] sm:text-5xl lg:text-6xl">Terms & Policies</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          The agreement and policies that apply when you use Channex, provided by Channex.io LTD.
        </p>

        <ul className="mt-10 border-t-2 border-foreground">
          {entries.map(({ href, id, name, summary }) => (
            <li key={href} id={id} className="border-b border-border">
              <Link to={href} prefetch="intent" className="group flex items-center justify-between gap-6 py-6">
                <span>
                  <span className="block font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-primary">{name}</span>
                  <span className="mt-1.5 block leading-relaxed text-muted-foreground">{summary}</span>
                </span>
                <ArrowRight aria-hidden="true" size={22} className="flex-none text-primary transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>

        <p className="mb-14 mt-6 leading-relaxed text-muted-foreground">
          Evaluating Channex? Read the <Link to={TRUST_PATH} className="text-link">trust and reliability summary</Link>.
        </p>

        <PolicyContact />
      </main>
      <Footer />
    </div>
  );
};

export default Policy;
