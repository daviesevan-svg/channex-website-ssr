import { Fragment } from "react";
import { Link } from "react-router";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { pageMeta } from "@/lib/seo";
import { policies } from "@/data/legal";
import {
  certification,
  questionnaire,
  STATUS_URL,
  SUPPORT_EMAIL,
  trustDescription,
  trustIntro,
  trustPrecedence,
  trustTitle,
  trustTopics,
  type TrustLink,
} from "@/data/trust";
import "@/components/policy/legal.css";
import type { Route } from "./+types/trust";

export const meta: Route.MetaFunction = ({ location }) =>
  pageMeta({ title: "Trust and Reliability | Channex", description: trustDescription }, location);

const SmartLink = ({ href, label, className }: TrustLink & { className: string }) =>
  href.startsWith("/") ? (
    <Link to={href} className={className}>{label}</Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{label}</a>
  );

const Sources = ({ sources }: { sources: TrustLink[] }) => (
  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
    Source:{" "}
    {sources.map((source, i) => (
      <Fragment key={source.href}>
        {i > 0 && "; "}
        <SmartLink {...source} className="underline decoration-muted-foreground/50 underline-offset-4 hover:text-primary hover:decoration-primary" />
      </Fragment>
    ))}
  </span>
);

const WithEmail = ({ text }: { text: string }) => (
  <>
    {text.split(SUPPORT_EMAIL).map((part, i) => (
      <Fragment key={i}>
        {i > 0 && <a href={`mailto:${SUPPORT_EMAIL}`} className="text-link">{SUPPORT_EMAIL}</a>}
        {part}
      </Fragment>
    ))}
  </>
);

const row = "grid scroll-mt-4 gap-4 border-t-2 border-foreground py-8 lg:grid-cols-12 lg:gap-10";

const Trust = () => (
  <div className="legal-page min-h-screen bg-background">
    <Header />
    <main>
      <section className="bg-primary pb-10 pt-28 text-white lg:pb-14 lg:pt-36">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h1 className="text-5xl font-semibold leading-[0.98] tracking-[-0.03em] sm:text-6xl lg:col-span-6 lg:text-7xl">{trustTitle}</h1>
            <div className="lg:col-span-6">
              <p className="text-lg leading-relaxed text-white/90 sm:text-xl">{trustIntro}</p>
              <div className="no-print mt-6 flex flex-col gap-3 sm:flex-row">
                <a href="#questionnaire" className="btn-signal">Request a security questionnaire</a>
                <a href={STATUS_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">Service status</a>
              </div>
            </div>
          </div>
          <nav aria-label="On this page" className="no-print mt-10 border-t border-white/30 pt-6 lg:mt-12">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm sm:gap-x-6 sm:gap-y-3 sm:text-[15px] font-medium">
              {trustTopics.map(({ id, title }) => (
                <li key={id}>
                  <a href={`#${id}`} className="underline decoration-white/40 underline-offset-4 hover:text-signal hover:decoration-signal">{title}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <div className="container mx-auto px-4 pb-20 pt-8 lg:px-6 lg:pb-24 lg:pt-12">
        <section id="certification" aria-labelledby="certification-title" className={row}>
          <h2 id="certification-title" className="text-2xl font-semibold leading-tight lg:col-span-4 lg:text-3xl">Certification</h2>
          <p className="border-l-4 border-signal bg-card px-5 py-4 text-lg leading-relaxed lg:col-span-8">
            {certification.text}
            <Sources sources={certification.sources} />
          </p>
        </section>

        {trustTopics.map(({ id, title, points, table, more }) => (
          <section key={id} id={id} aria-labelledby={`${id}-title`} className={row}>
            <h2 id={`${id}-title`} className="text-2xl font-semibold leading-tight lg:col-span-4 lg:text-3xl">{title}</h2>
            <div className="min-w-0 max-w-3xl lg:col-span-8">
              {table && (
                <div className="mb-6">
                  <table className="w-full border border-border bg-card text-left">
                    <caption className="mb-2 text-left font-semibold">{table.caption}</caption>
                    <thead className="sr-only">
                      <tr><th scope="col">Data</th><th scope="col">When it's deleted</th></tr>
                    </thead>
                    <tbody>
                      {table.rows.map(([data, period]) => (
                        <tr key={data} className="border-t border-border first:border-t-0">
                          <th scope="row" className="w-1/2 px-4 py-3 align-top font-medium">{data}</th>
                          <td className="px-4 py-3 align-top text-muted-foreground">{period}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <Sources sources={[table.source]} />
                </div>
              )}
              <ul className="space-y-4">
                {points.map(({ text, sources }) => (
                  <li key={text} className="text-[17px] leading-relaxed">
                    <WithEmail text={text} />
                    <Sources sources={sources} />
                  </li>
                ))}
              </ul>
              {more && <SmartLink {...more} className="text-link mt-6 inline-block" />}
            </div>
          </section>
        ))}

        <section id="questionnaire" aria-labelledby="questionnaire-title" className="mt-6 grid scroll-mt-4 gap-6 bg-ink p-6 text-white sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-10">
          <h2 id="questionnaire-title" className="text-3xl font-semibold leading-tight lg:col-span-4 lg:text-4xl">Security questionnaires</h2>
          <div className="lg:col-span-8">
            <p className="max-w-2xl text-lg leading-relaxed text-white/90">{questionnaire.text}</p>
            <p className="mt-1 text-sm text-white/70">
              Source: <Link to={questionnaire.sources[0].href} className="underline underline-offset-4 hover:text-white">{questionnaire.sources[0].label}</Link>
            </p>
            <a href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Security questionnaire")}`} className="btn-signal no-print mt-6">
              Email {SUPPORT_EMAIL}
            </a>
          </div>
        </section>

        <div className="mt-10 max-w-3xl">
          <p className="leading-relaxed text-muted-foreground">{trustPrecedence}</p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {policies.map(({ path, name }) => (
              <li key={path}><Link to={path} className="text-link">{name}</Link></li>
            ))}
          </ul>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export default Trust;
