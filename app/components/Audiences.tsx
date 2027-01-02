import { OTA_CHANNEL_COUNT } from "@/data/counts";

// Names the audiences explicitly, right under the hero. The rest of the site
// historically addressed commercial PMS vendors only ("For PMS Providers
// Only"), which read as a closed door to hotel groups building their own
// system — a segment that now comes inbound. Each of these is an audience
// Channex already states in llms.txt; none is invented here.

// Each mark is a 7x5 grid in the same cell language as the hero's rate board:
// "#" is filled, "o" is highlighted, "." is empty.
const audiences = [
  {
    mark: ["#######", "#o.o.o#", "#.....#", "#o.o.o#", "#######"],
    title: "PMS & booking engine vendors",
    body:
      "Add channel management to your product without building or maintaining OTA integrations. Resell it under your own brand.",
    fit: "Most common",
  },
  {
    mark: [".#####.", ".#o#o#.", ".#####.", ".#o#o#.", ".##.##."],
    title: "Hotel groups building in-house",
    body:
      "Running your own PMS instead of buying one? Connect it straight to the channels through the same API, rather than bolting a third-party channel manager onto it.",
    fit: "Growing fast",
  },
  {
    mark: ["...#...", "..###..", ".##o##.", ".#ooo#.", "##ooo##"],
    title: "Camping, glamping & vacation-rental platforms",
    body:
      "Outdoor hospitality, serviced apartments and short-term rental software — anywhere live rates and availability need to reach the channels.",
    fit: "Specialist",
  },
];

const CELL_FILL: Record<string, string> = {
  "#": "fill-primary",
  o: "fill-signal",
  ".": "fill-foreground/[0.07]",
};

const Mark = ({ rows }: { rows: string[] }) => (
  <svg viewBox="0 0 70 50" className="h-16 w-auto" aria-hidden="true">
    {rows.flatMap((row, y) =>
      [...row].map((cell, x) => <rect key={`${x}-${y}`} x={x * 10} y={y * 10} width="8.5" height="8.5" className={CELL_FILL[cell]} />),
    )}
  </svg>
);

const Audiences = () => {
  return (
    <section id="audiences" className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h2 className="section-title lg:col-span-6">Who Channex is for</h2>
          <p className="text-lg leading-relaxed text-muted-foreground lg:col-span-6">
            If you build the software a property runs on, {OTA_CHANNEL_COUNT} booking channels sit
            behind one API. You keep the customer relationship — we never sell direct to hotels.
          </p>
        </div>

        <div className="mt-12 grid border-t-2 border-foreground md:grid-cols-3 lg:mt-16">
          {audiences.map(({ mark, title, body, fit }) => (
            <div
              key={title}
              className="flex flex-col gap-4 border-b border-border py-8 md:border-b-0 md:border-l md:px-6 md:first:border-l-0 md:first:pl-0 lg:px-8"
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <Mark rows={mark} />
                <span className="text-sm font-medium text-muted-foreground">{fit}</span>
              </div>
              <h3 className="text-2xl font-semibold leading-tight lg:text-3xl">{title}</h3>
              <p className="leading-relaxed text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Audiences;
