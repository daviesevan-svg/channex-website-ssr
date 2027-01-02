import { Children, isValidElement, type ReactNode } from "react";
import { Link } from "react-router";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { policies, POLICY_INDEX_PATH, TRUST_PATH, type PolicyPath } from "@/data/legal";
import PolicyContact from "./PolicyContact";
import PolicyContents, { type ContentsEntry } from "./PolicyContents";
import PolicyNavigation from "./PolicyNavigation";
import "./legal.css";

type ElementProps = { id?: string; children?: ReactNode };

/** Reads each <section id> and its <h2> from the document, so the contents
 *  list is in the server-rendered HTML and can't drift from the text. */
function collectSections(node: ReactNode, found: ContentsEntry[] = []): ContentsEntry[] {
  Children.forEach(node, (child) => {
    if (!isValidElement<ElementProps>(child)) return;
    const { id, children } = child.props;
    if (child.type === "section" && id) {
      const heading = Children.toArray(children).find((el) => isValidElement(el) && el.type === "h2");
      const title = isValidElement<ElementProps>(heading) ? heading.props.children : undefined;
      if (typeof title === "string") found.push({ id, title });
      return;
    }
    collectSections(children, found);
  });
  return found;
}

interface PolicyPageProps {
  path: PolicyPath;
  id: string;
  title: string;
  date: string;
  children: ReactNode;
}

const PolicyPage = ({ path, id, title, date, children }: PolicyPageProps) => {
  const sections = collectSections(children);

  return (
    <div className="legal-page min-h-screen bg-background">
      <Header />
      <main className="container mx-auto max-w-6xl px-4 pb-20 pt-24 lg:px-6 lg:pt-28">
        <div id={id}>
          <h1 className="text-4xl font-semibold leading-[1.05] tracking-[-0.025em] sm:text-5xl lg:text-6xl">{title}</h1>
          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <p>{date}</p>
            <button type="button" onClick={() => window.print()} className="text-link no-print">
              Print or save as PDF
            </button>
          </div>
        </div>

        <div className="mt-6 lg:mt-8">
          <PolicyNavigation current={path} />
        </div>

        <div className="legal-layout mt-8 grid grid-cols-1 items-start gap-8 lg:mt-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
          <PolicyContents entries={sections} />
          <div className="min-w-0 max-w-3xl">
            <article className="legal-text">{children}</article>

            <div className="mt-14 space-y-12">
              <PolicyContact />
              <nav aria-label="Other policies" className="no-print">
                <p className="text-sm font-semibold">Other policies</p>
                <ul className="mt-3 border-t border-border">
                  {policies.filter((policy) => policy.path !== path).map((policy) => (
                    <li key={policy.path} className="border-b border-border">
                      <Link to={policy.path} className="group block py-4">
                        <span className="font-semibold group-hover:text-primary">{policy.name}</span>
                        <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{policy.summary}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  <Link to={POLICY_INDEX_PATH} className="text-link">All terms and policies</Link>
                  <Link to={TRUST_PATH} className="text-link">Trust and reliability summary</Link>
                </p>
              </nav>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PolicyPage;
