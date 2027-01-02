import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { OTA_CHANNEL_COUNT } from "@/data/counts";

// Literal copies of entries in app/data/integrations.ts. Importing the dataset
// here would ship all of it to the browser (see app/data/counts.ts).
const partners = [
  { name: "Booking.com", slug: "booking-com", logo: "/images/integrations/bookingcom-logo.webp" },
  { name: "Airbnb", slug: "airbnb", logo: "/images/integrations/airbnb-logo.webp" },
  { name: "Expedia", slug: "expedia", logo: "/images/integrations/expedia-logo.webp" },
  { name: "Agoda", slug: "agoda", logo: "/images/integrations/agoda-logo.webp", zoom: true },
  { name: "HRS", slug: "hrs", logo: "/images/integrations/hrs-logo.webp" },
  { name: "Google Hotels", slug: "google-hotels-and-vacation-rentals", logo: "/images/integrations/google-hotels-logo.png" },
  { name: "Trip.com", slug: "trip-com", logo: "/images/integrations/tripcom-logo.webp" },
  { name: "Hostelworld", slug: "hostelworld", logo: "/images/integrations/hostelworld-logo.png" },
  { name: "Hotelbeds", slug: "hotelbeds", logo: "/images/integrations/hotelbeds-logo.webp" },
  { name: "Traveloka", slug: "traveloka", logo: "/images/integrations/traveloka-logo.webp" },
  { name: "Hipcamp", slug: "hipcamp", logo: "/images/integrations/hipcamp-logo.webp" },
];

const Partners = () => {
  return (
    <section className="pb-16 lg:pb-28">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h2 className="section-title lg:col-span-6">One API, {OTA_CHANNEL_COUNT} booking channels</h2>
          <p className="text-lg leading-relaxed text-muted-foreground lg:col-span-6">
            Connect to Booking.com, Airbnb, Expedia, Agoda, Trip.com and dozens more — {OTA_CHANNEL_COUNT} booking
            channels in total. Features vary by channel, so check the channel-specific documentation before you build.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-3 lg:mt-16 lg:grid-cols-6">
          {partners.map(({ name, slug, logo, zoom }) => (
            <li key={slug} className="bg-white">
              <Link
                prefetch="intent"
                to={`/integrations/${slug}`}
                className="flex h-28 sm:h-36 flex-col items-center overflow-hidden justify-between px-4 pb-3 pt-4 sm:pb-4 sm:pt-6 transition-colors hover:bg-accent focus-visible:-outline-offset-2"
              >
                <span className="flex h-12 w-full sm:h-16 items-center justify-center">
                  <img src={logo} alt="" loading="lazy" decoding="async" className={`max-h-12 sm:max-h-16 max-w-full object-contain mix-blend-multiply sm:max-w-[8.5rem] ${zoom ? "scale-[1.8]" : ""}`} />
                </span>
                <span className="text-sm font-medium text-muted-foreground">{name}</span>
              </Link>
            </li>
          ))}
          <li className="bg-signal">
            <Link
              prefetch="intent"
              to="/integrations"
              className="flex h-28 sm:h-36 flex-col justify-between p-4 text-ink transition-colors hover:bg-ink hover:text-white focus-visible:-outline-offset-2"
            >
              <span className="font-display text-5xl font-semibold leading-none tracking-tight">
                +{OTA_CHANNEL_COUNT - partners.length}
              </span>
              <span className="flex items-center justify-between gap-2 text-sm font-semibold">
                more channels <ArrowRight size={18} className="flex-none" />
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Partners;
