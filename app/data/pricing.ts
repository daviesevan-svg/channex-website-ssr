import { WHITE_LABEL_DESCRIPTION } from "@/data/integration-copy";
// Single source of truth for pricing facts. Rendered by the /pricing page
// and its calculator, the /pricing.md markdown mirror, and /llms.txt —
// change numbers here and every surface stays in sync.
import { OTA_CHANNEL_COUNT, PARTNER_COUNT } from "@/data/counts";

export const PLATFORM_FEE = 130;
export const HOTEL_BASE_RATE = 7;
export const VR_BASE_RATE = 0.5;

export interface VolumeTier {
  thresh: number;
  rate: number;
}

export const HOTEL_TIERS: VolumeTier[] = [
  { thresh: 500, rate: 6 },
  { thresh: 1000, rate: 5 },
  { thresh: 2000, rate: 4 },
];

export const VR_TIERS: VolumeTier[] = [
  { thresh: 2000, rate: 0.45 },
  { thresh: 4000, rate: 0.4 },
  { thresh: 7000, rate: 0.3 },
];

/** Fees charged on top of the platform fee and the per-property rate. All of
 *  these come from Appendix 1 of the standard Service Agreement — they were
 *  contract-only until now, which left the pricing page claiming the platform
 *  fee plus per-property fee was "the whole bill". Publishing them here is what
 *  makes the "no hidden fees" line true rather than a liability.
 *
 *  NOTE on DUPLICATE_CHANNEL_FEE: Appendix 1 lists it as a bare "$1" with no
 *  period, unlike the two rows either side of it in the same table, which both
 *  say "/ month". Evan confirmed it is monthly. Worth fixing in the contract
 *  too, so the paper and this page cannot drift apart. */
export const STRIPE_TOKENISATION_FEE = 0.02;
export const DUPLICATE_CHANNEL_FEE = 1;

/** What each property gets before overage kicks in. */
export const INCLUDED_LIMITS = [
  { type: "Hotel", limits: "20 room types, 200 rate plans per property" },
  { type: "Vacation rental", limits: "50 room types, 10 rate plans per room type" },
];

/** Ceiling on each hotel size-overage line, per property. Held as a constant
 *  because it is now quoted on two rows, and these are contractual figures —
 *  two literals that must always agree are exactly how this page drifts. */
export const OVERAGE_CAP = 7;

/** Charged only on the part of a property that exceeds the limits above. */
export const OVERAGE_FEES = [
  { item: "Hotel — each room type over 20", fee: "$1", note: `capped at $${OVERAGE_CAP} per property` },
  { item: "Hotel — each rate plan over 200", fee: "$0.05", note: `capped at $${OVERAGE_CAP} per property` },
  { item: "Vacation rental — each rate plan over 10 per room type", fee: "$0.05", note: "" },
];

/** Usage-based fees that are not tied to property size. */
export const USAGE_FEES = [
  {
    item: "Duplicate channel connection",
    fee: `$${DUPLICATE_CHANNEL_FEE} / month`,
    note: "When one property connects to the same OTA more than once — five Booking.com connections on one hotel, for example. The first connection to each channel is included.",
  },
  {
    item: "Stripe tokenisation",
    fee: `$${STRIPE_TOKENISATION_FEE.toFixed(2)} / transaction`,
    note: "Optional. Only applies if you have us send card details to Stripe directly from Channex.",
  },
];

export function tierRate(count: number, baseRate: number, tiers: VolumeTier[]): number {
  let rate = baseRate;
  for (const tier of tiers) {
    if (count >= tier.thresh) rate = tier.rate;
  }
  return rate;
}

/** The calculator lives on /pricing. /pricing-calculator 301s here. */
export const CALCULATOR_ID = "calculator";
export const CALCULATOR_PATH = `/pricing#${CALCULATOR_ID}`;

/** Optional add-on, named as in the Channex docs. Quoted at the standard
 *  per-property rate; the volume tiers apply to the channel manager. */
export const ADDON_NAME = "Messages & Reviews";
export const ADDON_DESCRIPTION = "Guest messaging and review management.";
export const ADDON_HOTEL_RATE = HOTEL_BASE_RATE;
export const ADDON_VR_RATE = VR_BASE_RATE;

/** Monthly cost for a portfolio. Shared by the calculator and the homepage estimator. */
export function estimateMonthlyCost(hotels: number, units: number, addon = false) {
  const hotelRate = tierRate(hotels, HOTEL_BASE_RATE, HOTEL_TIERS);
  const unitRate = tierRate(units, VR_BASE_RATE, VR_TIERS);
  const hotelCost = hotels * hotelRate;
  const unitCost = units * unitRate;
  const addonCost = addon ? hotels * ADDON_HOTEL_RATE + units * ADDON_VR_RATE : 0;
  const total = Math.round((PLATFORM_FEE + hotelCost + unitCost + addonCost) * 100) / 100;
  const savings = hotels * (HOTEL_BASE_RATE - hotelRate) + units * (VR_BASE_RATE - unitRate);
  return { hotelRate, unitRate, hotelCost, unitCost, addonCost, total, savings };
}

export const plan = {
  name: "WhiteLabel",
  description:
    "For teams that build hotel software — commercial PMS products, booking engines, and in-house systems.",
};

export const includedFeatures = [
  "API access and webhooks",
  "Channel and Mapping API",
  "White-label through the API",
  "Channex dashboard and channel reports",
  "Unlimited users",
  "Support via chat and email",
  "Onboarding and training",
  "Free staging and certification",
];

export const CHANNELS_INCLUDED = `All ${OTA_CHANNEL_COUNT} booking channels are available on the plan, with no per-channel fees.`;

/** Who the product suits. Stated on the pricing page and in /pricing.md so
 *  unsuitable enquiries self-select out rather than becoming support load:
 *  Channex is a wholesale API needing engineering capacity, and the flat
 *  platform fee makes no sense for a single property. */
export const goodFit = [
  "You build the software a property runs on — a commercial PMS, booking engine, or your own in-house system",
  "You want to build with AI assistance — AI-assisted developers can build a working integration in hours, though going live also requires testing, Channex certification and OTA account authorization",
  "You're connecting a portfolio, not a single property — the platform fee is flat, so cost per property falls as you grow",
];

export const wrongFit = [
  "You run one hotel and want to connect it to OTAs — buy a channel manager directly instead; it will cost less and work out of the box",
  "You don't have development resources — there's no no-code option, this is an API",
  "You want us to manage your listings for you — we're wholesale infrastructure, not a managed service",
];

/** OTAs and other channels connect on separate terms from the WhiteLabel plan. */
export const OPEN_CHANNEL_FEE = 300;
export const OPEN_CHANNEL_URL = "https://docs.channex.io/for-ota/open-channel-api";

/** Terms from the Customer Agreement (sections 10.2, 11 and 13). */
export const CONTRACT_TERMS =
  "The contract runs for 1 year and renews automatically each year. You can cancel any time with 30 days' written notice.";

export interface Faq {
  /** Heading this entry is listed under. Entries without one go in the last group. */
  group?: string;
  question: string;
  answer: string;
}

const WHEN = "When charges start";
const WHAT = "What gets billed";
const PAYING = "Paying and cancelling";
const GENERAL = "General";

export const faqs: Faq[] = [
  {
    group: WHEN,
    question: "When do I start paying?",
    answer: "When you subscribe after passing certification. Staging and certification are free: sign up at staging.channex.io with no sales call and no card, and test your integration against the full API. After certification, there's no deadline to subscribe."
  },
  {
    group: WHEN,
    question: "Can I subscribe before I'm certified, or run a paid pilot?",
    answer: "No. Certify first, then subscribe. After that, a small pilot with a few users is fine, at standard prices."
  },
  {
    group: WHEN,
    question: `What does the $${PLATFORM_FEE}/month platform fee cover, and do I pay it with no live properties?`,
    answer: "It covers API access, the Channex dashboard, the Mapping API, unlimited users, standard tech support and onboarding assistance. You pay it even with 0 live properties: the fee is per account and we don't waive it. Per-property charges are billed on top."
  },
  {
    group: WHEN,
    question: "Is there a startup discount, a free period or a volume discount?",
    answer: "There's no startup discount or free period. The volume tiers are the only reductions: hotel rates drop from $7.00 to as low as $4.00 per property, and vacation rental rates from $0.50 to as low as $0.30 per unit. The pricing calculator shows the rate for your portfolio."
  },
  {
    group: WHAT,
    question: "What counts as an \"active\" property?",
    answer: "A property counts as live once it has at least one active channel connection. Properties with no active connection aren't billed. Adding or removing a property mid-month doesn't change that month's invoice. There's no pro rata charge or credit, and the change shows on the next invoice."
  },
  {
    group: WHAT,
    question: "Am I charged the hotel rate or the vacation rental rate?",
    answer: "Only the property type you set in Channex decides it. How the OTA lists the property makes no difference. If you don't set a type, the property is billed as a hotel. You can change the type later, and the change applies from the next invoice."
  },
  {
    group: WHAT,
    question: "What is a \"unit\"?",
    answer: `For vacation rentals, units are the total of count_of_rooms across all of a property's room types. For example, two room types with count_of_rooms of 2 and 3 make 5 units, or $${(5 * VR_BASE_RATE).toFixed(2)} a month at the standard rate. Hotels are charged per property.`
  },
  {
    group: WHAT,
    question: "How do I set up an aparthotel or apartment building?",
    answer: "Create one property in Channex for each Booking.com property, with one room type per apartment. Map your Airbnb listings to those room types. The property type you set decides how it's billed. A vacation rental property is limited to 50 room types, and a hotel property includes 20 before overage applies."
  },
  {
    group: WHAT,
    question: `Which properties are charged for ${ADDON_NAME}?`,
    answer: "Only properties that have the app installed and at least one active channel. If you install it mid-month, it's billed from the next invoice."
  },
  {
    group: WHAT,
    question: "Can I pause billing for a property, for example during a seasonal closure?",
    answer: "Yes. Deactivate all its channels before the month-end count. You don't need to delete it. For longer closures, keep in mind that a channel is removed after 1 month disabled, and a property with no active channel is permanently deleted after 90 days."
  },
  {
    group: WHAT,
    question: "Are there minimums, commissions or hidden fees?",
    answer: `No minimums and no commission — there's no minimum number of properties, no certification fee, no commission on bookings and no setup cost. Nor is anything hidden: every charge we can raise is published on this page. Most accounts pay the platform fee plus the per-property fee and nothing else, but three usage-based charges can be added on top: $${DUPLICATE_CHANNEL_FEE} a month for each duplicate connection where one property connects to the same OTA twice or more, $${STRIPE_TOKENISATION_FEE.toFixed(2)} per transaction if you use Stripe tokenisation, and overage on properties larger than the included limits of 20 room types and 200 rate plans per hotel.`
  },
  {
    group: PAYING,
    question: "How and when am I billed?",
    answer: "In your first month, only the platform fee is pro-rated from your start date. Properties that go live mid-month are billed from the next 1st. On the 1st of each month we charge your card automatically for the platform fee and per-property fees for that month in advance, and email you the invoice. Invoices are due within 14 days of the invoice date."
  },
  {
    group: PAYING,
    question: "How can I pay, and in which currency?",
    answer: "By card only, in USD only. We don't accept bank transfers."
  },
  {
    group: PAYING,
    question: "Do you charge VAT?",
    answer: "We charge UK VAT only to UK companies. EU customers need to provide a VAT ID when they subscribe, and their invoices can show reverse charge."
  },
  {
    group: PAYING,
    question: "How do I change my billing details or card?",
    answer: "In Channex, go to Organization → Billing → Manage subscription."
  },
  {
    group: PAYING,
    question: "What contract length is required, and how do I cancel?",
    answer: `${CONTRACT_TERMS} Send notice to support@channex.io. Billing stops at the end of the paid month in which your notice period ends. If a new month starts during those 30 days, that month is still billed. Adding or removing properties needs no notice.`
  },
  {
    group: PAYING,
    question: "Do I get a refund if I cancel?",
    answer: "Generally no. Amounts already billed aren't refunded. The main exception is for new customers: if you cancel within 30 days of your first payment by emailing support@channex.io, we refund your first monthly invoice in full. The other exceptions are listed in section 10.5 of the Customer Agreement."
  },
  {
    group: PAYING,
    question: "What agreement do we sign?",
    answer: "You sign up on our standard Customer Agreement, published in full on our Terms & Policies page at channex.io/policy. Read it before you sign up: it covers fees and billing, notice and termination, data protection and support."
  },
  {
    question: "Is there a setup or onboarding fee?",
    answer: "No. There are no setup fees. Onboarding and technical support are included in the platform fee."
  },
  {
    question: "How does white-labelling work?",
    answer: `White-labelling is API-first. ${WHITE_LABEL_DESCRIPTION} If you would rather not build channel mapping yourself, you can embed the Channex mapping screen in your PMS instead.`
  },
  {
    question: "Which channels are supported?",
    answer: `Channex connects to ${OTA_CHANNEL_COUNT} booking channels including Booking.com, Expedia, Airbnb, Google Hotel Search, Agoda, Hotelbeds, Hostelworld, and Trip.com, plus ${PARTNER_COUNT} PMS and technology partners. See the full list on the integrations page.`
  }
];

export const faqGroups: { title: string; items: Faq[] }[] = [WHEN, WHAT, PAYING, GENERAL].map((title) => ({
  title,
  items: faqs.filter((faq) => (faq.group ?? GENERAL) === title),
}));
