import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { HOTEL_BASE_RATE, HOTEL_TIERS, PLATFORM_FEE, VR_BASE_RATE, VR_TIERS, tierRate } from "@/data/pricing";

const money = (n: number) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });

const prices = [
  { value: money(PLATFORM_FEE), label: "Monthly platform fee, starting price" },
  { value: money(HOTEL_BASE_RATE), label: "Plus, per hotel property each month" },
  { value: money(VR_BASE_RATE), label: "Or, per vacation rental unit each month" },
];

const Slider = ({ id, label, value, max, step, onChange }: {
  id: string; label: string; value: number; max: number; step: number; onChange: (v: number) => void;
}) => (
  <div>
    <div className="flex items-baseline justify-between">
      <label htmlFor={id} className="font-medium">{label}</label>
      <output htmlFor={id} className="font-display text-2xl font-semibold tabular-nums">{value.toLocaleString("en-US")}</output>
    </div>
    <input
      id={id}
      type="range"
      min={0}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="mt-2 w-full accent-primary"
    />
  </div>
);

const PricingPreview = () => {
  const [hotels, setHotels] = useState(50);
  const [units, setUnits] = useState(0);
  const hotelRate = tierRate(hotels, HOTEL_BASE_RATE, HOTEL_TIERS);
  const unitRate = tierRate(units, VR_BASE_RATE, VR_TIERS);
  const total = Math.round((PLATFORM_FEE + hotels * hotelRate + units * unitRate) * 100) / 100;

  return (
    <section id="pricing" className="py-20 lg:py-28">
      <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-12 lg:gap-10 lg:px-6">
        <div className="lg:col-span-7">
          <h2 className="section-title">Transparent pricing</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            The WhiteLabel plan is one platform fee plus a low fee per property. No commission, no setup costs, and
            every chargeable extra published on the pricing page.
          </p>
          <dl className="mt-10 border-t-2 border-foreground">
            {prices.map(({ value, label }) => (
              <div key={label} className="flex flex-row-reverse items-baseline justify-end gap-4 border-b border-border py-5 sm:gap-6">
                <dt className="text-muted-foreground sm:text-lg">{label}</dt>
                <dd className="w-36 flex-none sm:w-60">
                  <span className="font-display text-5xl font-semibold leading-none tracking-[-0.03em] sm:text-7xl">{value}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="self-end border border-border bg-card p-6 sm:p-8 lg:col-span-5">
          <h3 className="text-2xl font-semibold">Estimate your monthly cost</h3>
          <div className="mt-6 space-y-5">
            <Slider id="est-hotels" label="Hotels" value={hotels} max={1000} step={10} onChange={setHotels} />
            <Slider id="est-units" label="Vacation rental units" value={units} max={5000} step={50} onChange={setUnits} />
          </div>
          <div className="mt-6 border-t border-border pt-5" aria-live="polite">
            <p className="font-display text-5xl font-semibold tracking-tight text-primary tabular-nums">
              {money(total)}<span className="ml-1 font-sans text-base font-normal tracking-normal text-muted-foreground">/ month</span>
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              {money(PLATFORM_FEE)} platform fee
              {hotels > 0 && ` + ${hotels.toLocaleString("en-US")} × ${money(hotelRate)}`}
              {units > 0 && ` + ${units.toLocaleString("en-US")} × ${money(unitRate)}`}
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link prefetch="intent" to="/pricing" className="btn-primary">Full pricing <ArrowRight size={18} /></Link>
            <Link prefetch="intent" to="/pricing-calculator" className="btn-outline">Open calculator</Link>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Volume discounts included. Optional extras excluded. All prices in USD, excluding VAT.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PricingPreview;
