import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { pageMeta } from "@/lib/seo";
import {
  CHANNEL_CONNECTION_COUNT,
  HOTEL_PROPERTY_COUNT,
  OTA_CHANNEL_COUNT,
  PMS_COUNT,
  VR_LISTING_COUNT,
  approx,
} from "@/data/counts";
import type { Route } from "./+types/about";

export const meta: Route.MetaFunction = ({ location }) =>
  pageMeta(
    {
      title: "About Channex | White-label Channel Manager API for PMS",
      description:
        "Channex was founded in 2020 after co-founder Evan Davies built and sold his own PMS. Meet the team behind the white-label channel manager API.",
    },
    location,
  );

const milestones = [
  { date: "2015", text: "Evan builds his own PMS." },
  { date: "December 2019", text: "He sells the PMS." },
  { date: "January 2020", text: "Channex is founded." },
  { date: "2022", text: "Hundreds of PMS integrations are live." },
  { date: "Today", text: `${PMS_COUNT} PMS partners and ${OTA_CHANNEL_COUNT} booking channels.` },
];

const team = [
  {
    name: "Evan Davies",
    role: "CEO & Co-Founder",
    bio: "Former hotelier. Built his own PMS in 2015 and sold it in 2019. Channex is the channel manager he wanted back then.",
    image: "/lovable-uploads/578448c6-4f90-414e-bbbd-a0d0d3ee17f2.webp",
  },
  {
    name: "Andrew Yudin",
    role: "CTO & Co-Founder",
    bio: "API architecture expert who has built scalable systems for millions of bookings.",
    image: "/lovable-uploads/c4fc7035-fd21-4f38-a290-7b8ae1bb38f9.webp",
  },
  {
    name: "Andrew Mamotko",
    role: "Senior Developer",
    bio: "15 years of experience building integrations and scalable systems.",
    image: "/lovable-uploads/2bba953c-5623-4d9e-9fd9-fd30a724a83a.webp",
  },
  {
    name: "Andrew Sokolov",
    role: "Senior Developer",
    bio: "Over 15 years of experience in front-end development and secure system design.",
    image: "/lovable-uploads/0a736d36-ed1f-4265-b5e6-c267de944708.webp",
  },
  {
    name: "Dawwalee Davies (Tikky)",
    role: "Co-Founder",
    bio: "Deep knowledge of the hotel industry.",
    image: "/lovable-uploads/b27de44c-9399-4ca2-aa2e-9d7990932c5a.webp",
  },
  {
    name: "Paloma Sanchez",
    role: "Head of Partnerships",
    bio: "Over 15 years of experience in sales and partnerships in hotel technology.",
    image: "/lovable-uploads/72ae10b3-884b-4f73-8f5a-1d2acb353b9d.webp",
  },
  {
    name: "Dmitry Krakosevich",
    role: "Senior Developer",
    bio: "Deep experience with PMS and OTA integrations.",
    image: "/lovable-uploads/c1982ae2-6167-4942-8ed6-7d753e056b5e.webp",
  },
  {
    name: "Sergey Kurmaev",
    role: "Senior DevOps",
    bio: "Automates pipelines, scales infrastructure and looks after reliability across cloud platforms.",
    image: "/lovable-uploads/f5dcca07-0e62-4c9f-8548-d08cee857114.webp",
  },
];

const principles = [
  {
    title: "An API you build on",
    text: "We build and maintain the OTA connections. You build the channel management screens inside your own PMS with our REST API, so your users never need to see a Channex screen.",
    link: { href: "https://docs.channex.io/", label: "Read the API docs" },
  },
  {
    title: "Published per-property pricing",
    text: "You pay a monthly platform fee plus a fee for each connected property. Every charge is on the pricing page, and we take no commission on bookings.",
    link: { href: "/pricing", label: "See pricing" },
  },
  {
    title: "Wholesale only",
    text: "We sell to PMS companies and to hotel groups building their own system. We never sell direct to hotels, and our agreement says we won't use your data to approach your customers.",
    link: { href: "/policy#terms", label: "Read the Customer Agreement" },
  },
];

const stats = [
  { value: String(OTA_CHANNEL_COUNT), label: "Booking channels" },
  { value: approx(HOTEL_PROPERTY_COUNT), label: "Hotel properties" },
  { value: approx(VR_LISTING_COUNT), label: "Vacation rental listings" },
  { value: approx(CHANNEL_CONNECTION_COUNT), label: "Channel connections" },
];

const About = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <main>
      <section className="bg-primary pb-12 pt-28 text-white lg:pb-16 lg:pt-36">
        <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-12 lg:items-end lg:gap-12 lg:px-6">
          <div className="lg:col-span-7">
            <h1 className="text-[2.75rem] font-semibold leading-[0.98] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
              The channel manager our <span className="whitespace-nowrap">co-founder</span> needed
            </h1>
            <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-white/90 sm:text-xl lg:mt-8">
              <p>
                Evan Davies was running hotels when he built his own property management system. The
                hardest part was the channel managers it had to connect to. They were expensive, had no
                modern API and wouldn't bend to fit his product.
              </p>
              <p>
                Channex was founded after he sold that PMS, to give other teams building hotel and rental
                software what he had been looking for.
              </p>
            </div>
          </div>

          <ol aria-label="Timeline" className="border-t-2 border-white lg:col-span-5">
            {milestones.map(({ date, text }, i) => {
              const current = i === milestones.length - 1;
              return (
                <li key={date} className="grid grid-cols-[8.5rem_minmax(0,1fr)] gap-4 border-b border-white/30 py-3.5 sm:grid-cols-[10rem_minmax(0,1fr)]">
                  <span className={`font-display text-lg font-semibold leading-snug ${current ? "text-signal" : ""}`}>{date}</span>
                  <span className="leading-snug text-white/90 sm:text-[17px]">{text}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section aria-labelledby="team-title" className="py-14 lg:py-20">
        <div className="container mx-auto px-4 lg:px-6">
          <h2 id="team-title" className="section-title">The team</h2>
          <ul className="mt-8 grid border-t-2 border-foreground sm:grid-cols-2 sm:gap-x-8 lg:mt-12 lg:grid-cols-4 lg:gap-y-4">
            {team.map(({ name, role, bio, image }) => (
              <li key={name} className="grid grid-cols-[5rem_minmax(0,1fr)] content-start gap-x-4 border-b border-border py-6 sm:block lg:py-8">
                <img
                  src={image}
                  alt=""
                  width={160}
                  height={160}
                  loading="lazy"
                  decoding="async"
                  className="row-span-2 h-20 w-20 rounded-full sm:mb-5 sm:h-36 sm:w-36 lg:h-40 lg:w-40"
                />
                <div>
                  <h3 className="text-xl font-semibold leading-tight lg:text-2xl">{name}</h3>
                  <p className="mt-1 text-sm font-semibold text-primary">{role}</p>
                </div>
                <p className="mt-2 leading-relaxed text-muted-foreground sm:mt-3">{bio}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="principles-title" className="border-y border-border bg-secondary/50 py-14 lg:py-20">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h2 id="principles-title" className="section-title lg:col-span-6">How we work</h2>
            <p className="text-lg leading-relaxed text-muted-foreground lg:col-span-6">
              We handle OTA connectivity so you can spend your time on your own product.
            </p>
          </div>
          <div className="mt-8 grid gap-px border-2 border-foreground bg-border md:grid-cols-3 lg:mt-12">
            {principles.map(({ title, text, link }) => (
              <div key={title} className="flex flex-col bg-card p-6 lg:p-8">
                <h3 className="text-2xl font-semibold leading-tight">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
                <p className="mt-auto pt-5">
                  {link.href.startsWith("https://") ? (
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-link">{link.label}</a>
                  ) : link.href.includes("#") ? (
                    <a href={link.href} className="text-link">{link.label}</a>
                  ) : (
                    <Link to={link.href} className="text-link">{link.label}</Link>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-14 lg:px-6 lg:py-20">
        <section aria-labelledby="numbers-title">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="numbers-title" className="text-3xl font-semibold leading-tight lg:text-4xl">Channex today</h2>
            <Link to="/integrations" className="text-link">See all channels and partners</Link>
          </div>
          <dl className="mt-6 grid grid-cols-2 gap-y-8 border-t-2 border-foreground pt-8 lg:grid-cols-4">
            {stats.map(({ value, label }) => (
              <div key={label} className="flex flex-col border-l border-border pl-4 sm:pl-6">
                <dt className="order-2 mt-2 text-sm text-muted-foreground sm:text-base">{label}</dt>
                <dd className="order-1 font-display text-3xl font-semibold leading-none tracking-tight sm:text-5xl">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
            Vacation rental listings include campsites and glamping. A channel connection links one property
            to one booking channel.
          </p>
        </section>

        <aside className="mt-12 grid gap-6 bg-primary p-6 text-white sm:p-10 lg:mt-16 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <h2 className="text-3xl font-semibold lg:text-4xl">Building a PMS?</h2>
            <p className="mt-3 text-lg leading-relaxed text-white/90">
              See how integration works, from a free staging account to going live. Or tell us what you're
              building and which channels you need.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-6 lg:justify-end">
            <Link to="/start-integration" className="btn-signal">
              Start integration <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="btn-ghost-light">Talk to the team</Link>
          </div>
        </aside>
      </div>
    </main>
    <Footer />
  </div>
);

export default About;
