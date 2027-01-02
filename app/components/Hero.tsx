import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import RateBoard from "./RateBoard";
import { CHANNEL_CONNECTION_COUNT, HOTEL_PROPERTY_COUNT, OTA_CHANNEL_COUNT, VR_LISTING_COUNT, approx } from "@/data/counts";

const stats = [
  { value: approx(CHANNEL_CONNECTION_COUNT), label: "Channel connections" },
  { value: approx(HOTEL_PROPERTY_COUNT), label: "Hotel properties" },
  { value: approx(VR_LISTING_COUNT), label: "Vacation rental listings" },
  // Customer Agreement section 9.2. Keep this worded as a commitment.
  { value: "99.5%", label: "Uptime commitment", note: "Measured monthly" },
];

const Hero = () => {
  return (
    <section className="pt-16">
      <div className="container mx-auto px-4 lg:px-6 pt-10 pb-10 lg:pt-10 lg:pb-10">
        <p className="mb-5 flex items-center gap-2.5 text-sm font-semibold sm:text-base">
          <span aria-hidden="true" className="h-3 w-3 flex-none bg-signal" />
          Wholesale only — never direct to hotels
        </p>
        <h1 className="text-[3.1rem] font-semibold leading-[0.95] tracking-[-0.03em] sm:text-7xl lg:text-[5.75rem] xl:text-[6.5rem]">
          White-Label Channel Manager API
        </h1>

        <div className="mt-8 grid gap-6 lg:mt-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <p className="text-lg leading-relaxed text-muted-foreground sm:text-xl lg:col-span-7">
            Connect your PMS — or your own in-house system — to {OTA_CHANNEL_COUNT} booking channels, including Booking.com, Airbnb and Expedia, with a modern REST API.{" "}
            <span className="text-foreground">No CSV mapping. No XML files.</span>
          </p>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <Link prefetch="intent" to="/start-integration" className="btn-primary">
              Start Integration
              <ArrowRight size={18} />
            </Link>
            <a href="https://docs.channex.io/" target="_blank" rel="noopener noreferrer" className="btn-outline">
              API Documentation
            </a>
          </div>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Already built a PMS?{" "}
          <Link to="/integration-guide" className="text-link">Read the guide to connecting your first property</Link>.
        </p>
      </div>

      <div className="bg-primary text-white">
        <div className="container mx-auto px-4 lg:px-6 pt-4 pb-12 sm:pt-10">
          <RateBoard />

          <dl className="mt-10 grid grid-cols-2 gap-y-8 lg:mt-12 lg:grid-cols-4">
            {stats.map(({ value, label, note }) => (
              <div key={label} className="flex flex-col border-l border-white/30 pl-4 sm:pl-6">
                <dt className="order-2 mt-2 text-sm text-white/90 sm:text-base">
                  {label}
                  {note && <span className="block text-sm text-white/80">{note}</span>}
                </dt>
                <dd className="order-1 font-display text-3xl font-semibold leading-none tracking-tight sm:text-5xl">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default Hero;
