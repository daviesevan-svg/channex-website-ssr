import { useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { OTA_CHANNEL_COUNT } from "@/data/counts";

// An illustrative rate calendar for the homepage hero. The figures are made
// up and the board says so. Events are described in plain words on purpose:
// a mock payload would read as real API documentation.

const DAYS = ["Wed", "Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];
const CHANNELS = ["Booking.com", "Airbnb", "Expedia", "Agoda"];
const WEEKEND = [2, 3];
const BOOKING_ORDER = [1, 0, 3, 2];

interface Night {
  rate: number;
  rooms: number;
  closed: boolean;
}

const INITIAL: Night[] = [135, 140, 180, 195, 150, 120, 120, 125, 140, 175].map((rate, i) => ({
  rate,
  rooms: [6, 5, 4, 3, 4, 7, 6, 5, 4, 2][i],
  closed: i === 5,
}));

interface BoardEvent {
  seq: number;
  kind: "rate" | "close" | "booking";
  nights: number[];
  channel?: number;
  text: string;
}

const FIRST_EVENT: BoardEvent = {
  seq: 0,
  kind: "rate",
  nights: WEEKEND,
  text: "Weekend rates sent from your PMS to every connected channel.",
};

// Narrow screens show fewer nights so the cells stay legible.
const visibility = (i: number) =>
  i < 4 ? "flex" : i < 6 ? "hidden sm:flex" : i < 8 ? "hidden md:flex" : "hidden xl:flex";

const ROW =
  "grid grid-cols-[6.5rem_repeat(4,minmax(0,1fr))] sm:grid-cols-[9rem_repeat(6,minmax(0,1fr))] md:grid-cols-[11rem_repeat(8,minmax(0,1fr))] xl:grid-cols-[12rem_repeat(10,minmax(0,1fr))]";
const CELL = "items-center justify-center border-l border-border tabular-nums";
const LABEL = "flex items-center px-3 sm:px-4 text-sm font-medium";

const isOpen = (n: Night) => !n.closed && n.rooms > 0;

const RateBoard = () => {
  const [nights, setNights] = useState(INITIAL);
  const [event, setEvent] = useState(FIRST_EVENT);

  const update = (targets: number[], change: (n: Night) => Night, next: Omit<BoardEvent, "seq" | "nights">) => {
    setNights((prev) => prev.map((n, i) => (targets.includes(i) ? change(n) : n)));
    setEvent({ ...next, nights: targets, seq: event.seq + 1 });
  };

  const raise = (n: Night): Night => ({ ...n, closed: false, rate: n.rate >= 300 ? 120 : n.rate + 15 });

  const raiseNight = (i: number) => {
    const n = nights[i];
    update([i], raise, {
      kind: "rate",
      text: `${DAYS[i]}'s rate is now $${raise(n).rate} on every connected channel.`,
    });
  };

  const raiseWeekend = () =>
    update(WEEKEND, raise, {
      kind: "rate",
      text: "New weekend rates sent from your PMS to every connected channel.",
    });

  const closeNight = () => {
    const current = nights.findIndex((n, i) => n.closed && i < 4);
    const target = current === -1 ? 1 : (current + 1) % 4;
    setNights((prev) => prev.map((n, i) => (i < 4 ? { ...n, closed: i === target } : n)));
    setEvent({
      seq: event.seq + 1,
      kind: "close",
      nights: [target],
      text: `Stop-sell set for ${DAYS[target]}. Every connected channel closes that night.`,
    });
  };

  const receiveBooking = () => {
    const start = event.seq % BOOKING_ORDER.length;
    const order = [...BOOKING_ORDER.slice(start), ...BOOKING_ORDER.slice(0, start)];
    const target = order.find((i) => isOpen(nights[i]));
    if (target === undefined) {
      setNights(INITIAL);
      setEvent({ ...FIRST_EVENT, seq: event.seq + 1, text: "Example reset. Weekend rates sent to every channel." });
      return;
    }
    const channel = event.seq % CHANNELS.length;
    update([target], (n) => ({ ...n, rooms: n.rooms - 1 }), {
      kind: "booking",
      channel,
      text: `New ${CHANNELS[channel]} booking for ${DAYS[target]} pushed to your PMS by webhook.`,
    });
  };

  const inbound = event.kind === "booking";
  const active = (i: number) => event.nights.includes(i);
  // Re-keying restarts the flash; the delay staggers it down (or up) the rows.
  const flash = (i: number, row: number) =>
    event.seq > 0 && active(i)
      ? { key: `${i}-${event.seq}`, cls: "animate-cell-flash", style: { animationDelay: `${row * 90}ms` } }
      : { key: `${i}`, cls: "", style: undefined };

  const Arrow = inbound ? ArrowUp : ArrowDown;

  return (
    <figure className="overflow-hidden rounded-lg bg-card text-foreground">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-3 py-3 sm:px-4">
        <p className="font-semibold">
          Double room <span className="font-normal text-muted-foreground">· illustrative example</span>
        </p>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={raiseWeekend} className="hidden sm:inline-flex h-9 items-center rounded-md border border-input px-3 text-sm font-medium hover:border-foreground hover:bg-muted">
            Raise weekend rates
          </button>
          <button type="button" onClick={closeNight} className="inline-flex h-9 items-center rounded-md border border-input px-3 text-sm font-medium hover:border-foreground hover:bg-muted">
            Close a night
          </button>
          <button type="button" onClick={receiveBooking} className="inline-flex h-9 items-center rounded-md bg-signal px-3 text-sm font-semibold text-ink hover:bg-ink hover:text-white">
            Receive a booking
          </button>
        </div>
      </div>

      <div className={`${ROW} min-h-9 border-b border-border bg-muted/60 text-xs text-muted-foreground`}>
        <div className={`${LABEL} text-xs`}>Select a rate to change it</div>
        {DAYS.map((d, i) => (
          <div key={i} className={`${visibility(i)} ${CELL} font-medium ${active(i) ? "text-foreground" : ""}`}>
            {d}
          </div>
        ))}
      </div>

      <div className={`${ROW} h-14 border-b border-border`}>
        <div className={`${LABEL} !items-start flex-col justify-center leading-tight`}>
          <span className="font-semibold">Your PMS</span>
          <span className="text-xs font-normal text-muted-foreground">Nightly rate</span>
        </div>
        {nights.map((n, i) => {
          const f = flash(i, inbound ? CHANNELS.length : 0);
          return (
            <button
              key={f.key}
              type="button"
              style={f.style}
              onClick={() => raiseNight(i)}
              aria-label={`Raise the rate for ${DAYS[i]}, currently $${n.rate}`}
              className={`${visibility(i)} ${CELL} ${f.cls} text-base font-semibold focus-visible:-outline-offset-2 hover:bg-accent ${
                active(i) && !inbound ? "bg-primary text-white hover:bg-ink" : ""
              }`}
            >
              ${n.rate}
            </button>
          );
        })}
      </div>

      <div className={`${ROW} h-10 text-sm`}>
        <div className={`${LABEL} font-normal text-muted-foreground`}>Rooms left</div>
        {nights.map((n, i) => {
          const f = inbound ? flash(i, CHANNELS.length) : { key: `${i}`, cls: "", style: undefined };
          return (
            <div key={f.key} style={f.style} className={`${visibility(i)} ${CELL} ${f.cls} ${active(i) ? "bg-accent font-semibold" : "text-muted-foreground"}`}>
              {n.rooms}
            </div>
          );
        })}
      </div>

      <div className={`${ROW} min-h-12 bg-ink text-white`}>
        <div className={`${LABEL} gap-2 font-semibold`}>
          <img src="/lovable-uploads/channex-logo-mark.webp" alt="" width={20} height={20} className="hidden h-5 w-5 rounded-sm sm:block" />
          Channex
        </div>
        {nights.map((_, i) => (
          <div key={i} aria-hidden="true" className={`${visibility(i)} items-center justify-center border-l border-white/10`}>
            {active(i) ? (
              <span className={`flex h-7 w-7 items-center justify-center rounded-sm ${inbound ? "bg-signal text-ink" : "bg-primary"}`}>
                <Arrow size={16} strokeWidth={2.5} />
              </span>
            ) : (
              <span className="h-full w-px bg-white/15" />
            )}
          </div>
        ))}
      </div>

      {CHANNELS.map((channel, c) => (
        <div key={channel} className={`${ROW} h-11 border-b border-border text-sm`}>
          <div className={LABEL}>{channel}</div>
          {nights.map((n, i) => {
            const source = inbound && active(i) && event.channel === c;
            const f = flash(i, inbound ? (source ? 0 : CHANNELS.length + c + 1) : c + 1);
            const open = isOpen(n);
            return (
              <div
                key={f.key}
                style={f.style}
                className={`${visibility(i)} ${CELL} ${f.cls} ${
                  source
                    ? "bg-signal font-semibold text-ink"
                    : !open
                      ? "hatched text-xs text-muted-foreground"
                      : active(i)
                        ? "bg-accent font-semibold text-accent-foreground"
                        : "text-muted-foreground"
                }`}
              >
                {source ? "Booked" : open ? `$${n.rate}` : "Closed"}
              </div>
            );
          })}
        </div>
      ))}

      <figcaption className="flex flex-col gap-1 px-3 py-3 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-4">
        <span aria-live="polite" className="font-medium">{event.text}</span>
        <span className="text-muted-foreground">+ {OTA_CHANNEL_COUNT - CHANNELS.length} more channels</span>
      </figcaption>
    </figure>
  );
};

export default RateBoard;
