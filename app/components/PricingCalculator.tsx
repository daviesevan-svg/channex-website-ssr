import { useState } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  ADDON_DESCRIPTION,
  ADDON_HOTEL_RATE,
  ADDON_NAME,
  ADDON_VR_RATE,
  HOTEL_BASE_RATE,
  HOTEL_TIERS,
  PLATFORM_FEE,
  VR_BASE_RATE,
  VR_TIERS,
  estimateMonthlyCost,
  type VolumeTier,
} from "@/data/pricing";

const fmt = (n: number) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const num = (n: number) => n.toLocaleString("en-US");

const parseCount = (value: string) => Math.max(0, parseInt(value, 10) || 0);

const plural = (n: number, one: string, many: string) => `${num(n)} ${n === 1 ? one : many}`;

interface CountFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  count: number;
  rate: number;
  baseRate: number;
  unit: string;
  units: string;
  tiers: VolumeTier[];
}

function CountField({ id, label, value, onChange, count, rate, baseRate, unit, units, tiers }: CountFieldProps) {
  const next = tiers.find((t) => count < t.thresh);
  const current = [...tiers].reverse().find((t) => count >= t.thresh);

  return (
    <div className="border-b border-border p-5 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <label htmlFor={id} className="text-lg font-semibold">{label}</label>
        <span className={`font-semibold tabular-nums ${rate < baseRate ? "text-primary" : "text-muted-foreground"}`}>
          {fmt(rate)} / {unit}
        </span>
      </div>
      <Input
        id={id}
        type="number"
        min="0"
        inputMode="numeric"
        value={value}
        placeholder="0"
        onChange={(e) => onChange(e.target.value)}
        aria-describedby={`${id}-hint`}
        className="mt-3 h-14 px-4 font-display text-2xl font-semibold tabular-nums md:text-2xl [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
      />
      <ul className="mt-3 grid grid-cols-3 gap-1.5 text-xs sm:text-sm" aria-label={`${label} volume discounts`}>
        {tiers.map((tier) => (
          <li
            key={tier.thresh}
            aria-current={tier === current ? "true" : undefined}
            className={`px-2 py-1.5 tabular-nums sm:px-3 ${
              tier === current
                ? "bg-primary text-primary-foreground"
                : count >= tier.thresh
                  ? "bg-accent text-accent-foreground"
                  : "bg-muted text-muted-foreground"
            }`}
          >
            <span className="block">{num(tier.thresh)}+</span>
            <span className="block font-semibold">{fmt(tier.rate)}</span>
          </li>
        ))}
      </ul>
      <p id={`${id}-hint`} className="mt-3 text-sm text-muted-foreground">
        {next
          ? `${plural(next.thresh - count, `more ${unit}`, `more ${units}`)} to reach ${fmt(next.rate)} / ${unit}`
          : "Lowest volume rate applied"}
      </p>
    </div>
  );
}

function Line({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex justify-between gap-4 py-1.5">
      <dt className="text-white/80">{label}</dt>
      <dd className="whitespace-nowrap tabular-nums">{fmt(value)}</dd>
    </div>
  );
}

export default function PricingCalculator() {
  const [hotelsInput, setHotelsInput] = useState("");
  const [unitsInput, setUnitsInput] = useState("");
  const [addon, setAddon] = useState(false);

  const hotels = parseCount(hotelsInput);
  const units = parseCount(unitsInput);
  const { hotelRate, unitRate, hotelCost, unitCost, addonCost, total, savings } =
    estimateMonthlyCost(hotels, units, addon);

  const count = hotels + units;
  // Blended: averages hotels and VR units together, so label it as an average.
  const average = count > 0 ? total / count : null;

  return (
    <div className="grid border border-foreground bg-card lg:grid-cols-12">
      <div className="flex min-w-0 flex-col lg:col-span-7">
        <CountField
          id="calc-hotels"
          label="Hotels"
          value={hotelsInput}
          onChange={setHotelsInput}
          count={hotels}
          rate={hotelRate}
          baseRate={HOTEL_BASE_RATE}
          unit="hotel"
          units="hotels"
          tiers={HOTEL_TIERS}
        />
        <CountField
          id="calc-units"
          label="Vacation rental units"
          value={unitsInput}
          onChange={setUnitsInput}
          count={units}
          rate={unitRate}
          baseRate={VR_BASE_RATE}
          unit="unit"
          units="units"
          tiers={VR_TIERS}
        />
        <div className={`flex flex-1 items-start gap-4 p-5 transition-colors sm:px-8 sm:py-6 ${addon ? "bg-accent" : ""}`}>
          <Checkbox
            id="calc-addon"
            checked={addon}
            onCheckedChange={(c) => setAddon(c === true)}
            aria-describedby="calc-addon-hint"
            className="mt-0.5 h-5 w-5 bg-card data-[state=checked]:bg-primary"
          />
          <div className="flex-1">
            <label htmlFor="calc-addon" className="block cursor-pointer text-lg font-semibold leading-6">
              Add {ADDON_NAME}
            </label>
            <p id="calc-addon-hint" className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {ADDON_DESCRIPTION} {fmt(ADDON_HOTEL_RATE)} per hotel and {fmt(ADDON_VR_RATE)} per vacation rental
              unit on top of the channel manager.
            </p>
          </div>
        </div>
      </div>

      <div className="flex min-w-0 flex-col bg-ink p-5 text-white sm:p-8 lg:col-span-5">
        <div aria-live="polite">
          <h3 className="font-sans text-base font-medium tracking-normal text-white/80">Estimated monthly cost</h3>
          <p
            data-testid="calc-total"
            className={`mt-2 break-words font-display font-semibold leading-tight tracking-[-0.03em] tabular-nums ${
              total >= 100000 ? "text-4xl" : "text-5xl xl:text-6xl"
            }`}
          >
            {fmt(total)}
          </p>
          <p className="mt-2 text-sm text-white/80 tabular-nums">
            {fmt(total * 12)} / year
            {average !== null && <> · {fmt(average)} avg per property</>}
          </p>

          <dl className="mt-6 border-y border-white/20 py-4">
            <Line label="Platform fee" value={PLATFORM_FEE} />
            {hotels > 0 && <Line label={`${plural(hotels, "hotel", "hotels")} × ${fmt(hotelRate)}`} value={hotelCost} />}
            {units > 0 && <Line label={`${plural(units, "unit", "units")} × ${fmt(unitRate)}`} value={unitCost} />}
            {addonCost > 0 && <Line label={ADDON_NAME} value={addonCost} />}
          </dl>

          {savings > 0 && (
            <p className="mt-4 bg-signal px-3 py-2 text-sm font-semibold text-ink">
              Volume discounts save you {fmt(savings)} a month
            </p>
          )}
        </div>

        <div className="mt-auto pt-8">
          <Link to="/contact" className="btn-ghost-light h-auto min-h-12 w-full whitespace-normal py-2 text-center">
            Talk to us about your integration
            <ArrowRight size={18} className="hidden flex-none sm:block" />
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-white/80">
            All prices in USD, excluding VAT. Excludes{" "}
            <a href="#other-charges" className="underline underline-offset-4 hover:text-white">usage and overage fees</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
