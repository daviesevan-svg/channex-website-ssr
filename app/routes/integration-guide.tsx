import { Link } from "react-router";
import type { Route } from "./+types/integration-guide";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CopyButton from "@/components/CopyButton";
import { pageMeta } from "@/lib/seo";
import { INTEGRATION_GUIDE_PATH } from "@/data/integration-copy";
import { guideDescription, guideIntro, guideSections, guideTitle, starterPrompt } from "@/data/integration-guide";

const MARKDOWN = `${INTEGRATION_GUIDE_PATH}.md`;

export const meta: Route.MetaFunction = ({ location }) => [
  ...pageMeta({ title: "PMS Integration Guide for Developers and AI Assistants | Channex", description: guideDescription }, location),
  { tagName: "link", rel: "alternate", type: "text/markdown", href: MARKDOWN },
];

const Inline = ({ text }: { text: string }) => (
  <>
    {text.split("`").map((part, i) =>
      i % 2 ? <code key={i} className="break-words rounded-sm bg-secondary px-1 py-0.5 font-mono text-[0.85em] text-foreground">{part}</code> : part,
    )}
  </>
);

export default function IntegrationGuide() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-28 pb-20">
        <div className="container mx-auto max-w-6xl px-4 lg:px-6">
          <div className="mb-12 max-w-3xl">
            <p className="eyebrow mb-5">For developers and any AI coding assistant</p>
            <h1 className="text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">{guideTitle}</h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{guideIntro}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="https://staging.channex.io/" className="btn-primary">Create a free staging account</a>
              <a href={MARKDOWN} className="btn-outline">Read as Markdown</a>
            </div>
            <p className="mt-5 text-sm text-muted-foreground">
              New to Channex? <Link to="/start-integration" className="text-link">Start with the short overview</Link>.
            </p>
          </div>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-14">
            <nav aria-label="On this page" className="border-t-2 border-foreground pt-4 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:pb-2">
              <h2 className="mb-3 font-sans text-sm font-semibold tracking-normal">On this page</h2>
              <ol className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm leading-snug lg:grid-cols-1 lg:gap-y-2">
                {[{ id: "prompt", title: "Starter prompt" }, ...guideSections].map(({ id, title }) => (
                  <li key={id}><a href={`#${id}`} className="text-muted-foreground hover:text-primary">{title}</a></li>
                ))}
              </ol>
            </nav>

            <div className="min-w-0 space-y-14">
              <section id="prompt" className="scroll-mt-8">
                <h2 className="text-3xl font-semibold">Starter prompt</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  Paste this into your AI coding assistant with your PMS project open. You can also give it the{" "}
                  <a href={MARKDOWN} className="text-link">Markdown version</a> of this guide.
                </p>
                <div className="mt-5 overflow-hidden rounded-lg bg-ink text-white">
                  <div className="flex items-center justify-between border-b border-white/15 px-5 py-3">
                    <span className="text-sm text-white/80">Prompt</span>
                    <CopyButton text={starterPrompt} label="Copy prompt" />
                  </div>
                  <pre className="whitespace-pre-wrap break-words p-5 font-mono text-sm leading-6">{starterPrompt}</pre>
                </div>
              </section>

              {guideSections.map(({ id, alias, title, highlight, intro, points, code, check, links }) => (
                <section key={id} id={id} className={`relative scroll-mt-8 ${highlight ? "border-2 border-foreground bg-card" : "border-t-2 border-foreground pt-6"}`}>
                  {alias && <span id={alias} className="absolute top-0 scroll-mt-8" />}
                  <h2 className={`text-3xl font-semibold ${highlight ? "bg-signal px-5 py-4 text-ink sm:px-8 sm:py-5" : ""}`}>{title}</h2>
                  <div className={highlight ? "px-5 pb-6 pt-2 sm:px-8 sm:pb-8" : undefined}>
                    <p className="mt-3 text-lg leading-relaxed text-muted-foreground"><Inline text={intro} /></p>
                    <ul className="mt-6 space-y-4">
                      {points.map((point) => (
                        <li key={point.title} className="relative pl-6 leading-relaxed text-muted-foreground">
                          <span aria-hidden="true" className={`absolute left-0 top-2.5 h-2 w-2 ${highlight ? "bg-destructive" : "bg-primary"}`} />
                          <strong className="font-semibold text-foreground">{point.title}</strong> <Inline text={point.text} />
                        </li>
                      ))}
                    </ul>
                    {code && (
                      <div className="mt-6 overflow-hidden rounded-lg bg-ink text-white">
                        <div className="flex items-center justify-between border-b border-white/15 px-5 py-3">
                          <span className="text-sm text-white/80">{code.label}</span>
                          <CopyButton text={code.text} />
                        </div>
                        <pre className="overflow-x-auto p-5 font-mono text-sm leading-6" tabIndex={0} aria-label={code.label}><code>{code.text}</code></pre>
                      </div>
                    )}
                    {check && (
                      <p className="mt-6 border-l-4 border-signal bg-card px-5 py-4 leading-relaxed">
                        <strong className="font-semibold">Check it works:</strong> <Inline text={check} />
                      </p>
                    )}
                    <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                      {links.map(({ label, href }) => (
                        <li key={href}><a href={href} className="text-link">{label}</a></li>
                      ))}
                    </ul>
                  </div>
                </section>
              ))}

              <aside className="bg-primary p-6 text-white sm:p-8">
                <h2 className="text-2xl font-semibold">Ready to start building?</h2>
                <p className="mt-3 leading-relaxed text-white/90">
                  Staging and certification are free. For a question about scope, tell us your property type, the channels you need and what your PMS supports.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a href="https://staging.channex.io/" className="btn-signal">Create a free staging account</a>
                  <Link to="/contact" className="btn-ghost-light">Talk to the team</Link>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
