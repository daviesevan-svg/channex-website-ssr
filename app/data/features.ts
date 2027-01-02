// Content for /features. The page, its structured data and the feature list in
// /llms.txt all read from here. Every claim comes from the linked docs page or
// from app/data/pricing.ts, so check the source before changing one.
import { CHANNEL_API_URL, INTEGRATION_GUIDE_PATH } from "@/data/integration-copy";
import { HOTEL_BASE_RATE, STRIPE_TOKENISATION_FEE, VR_BASE_RATE } from "@/data/pricing";

export const DOCS_URL = "https://docs.channex.io";
const API = `${DOCS_URL}/api-v.1-documentation`;
const APP = `${DOCS_URL}/application-documentation`;
const GUIDES = `${DOCS_URL}/guides`;

export const DOCS_MCP_URL = `${DOCS_URL}/~gitbook/mcp`;
/** Other pages link here, so keep this id stable. */
export const CARD_PAYMENTS_ID = "card-payments";

export interface FeatureLink {
  label: string;
  href: string;
}

export interface Feature {
  id: string;
  nav: string;
  title: string;
  summary: string;
  points: string[];
  /** Example API calls, relative to /api/v1. */
  calls?: string[];
  links: FeatureLink[];
}

// The add-on is priced at the standard per-property rate, as on /pricing.
export const MESSAGING_PRICES = [
  { price: `$${HOTEL_BASE_RATE}`, unit: "per hotel property a month" },
  { price: `$${VR_BASE_RATE.toFixed(2)}`, unit: "per vacation rental unit a month" },
];
export const MESSAGING_PRICE_TEXT = MESSAGING_PRICES.map(({ price, unit }) => `${price} ${unit}`).join(" or ");
export const TOKENISATION_PRICE = `$${STRIPE_TOKENISATION_FEE.toFixed(2)} per transaction`;

export const coreFeatures: Feature[] = [
  {
    id: "availability-rates",
    nav: "Rates & availability",
    title: "Availability, rates and restrictions",
    summary:
      "Send room availability, prices and stay restrictions to Channex, and Channex passes them to the property's connected channels.",
    points: [
      "Update many dates, date ranges and rate plans in one request, or limit an update to certain weekdays.",
      "Set minimum and maximum stay, closed to arrival, closed to departure and stop sell.",
      "Price per room or per occupancy, and derive one rate plan from another by a percentage or fixed amount.",
      "Hold up to 730 days of inventory. The default is 500.",
    ],
    calls: ["POST /availability", "POST /restrictions"],
    links: [
      { label: "Availability and Rates docs", href: `${API}/ari` },
      { label: "Rate plans", href: `${API}/rate-plans-collection` },
    ],
  },
  {
    id: "bookings-webhooks",
    nav: "Bookings",
    title: "Bookings and webhooks",
    summary:
      "Receive new bookings, modifications and cancellations from all connected channels in one format. Each change arrives as a revision that your PMS saves and then acknowledges.",
    points: [
      "One request to the booking feed returns unacknowledged revisions for all your properties.",
      "Webhooks cover a single property or your whole account. They can be signed with HMAC-SHA256. If your server returns an error, Channex retries for about 24 hours.",
      "Other events include sync errors, unmapped rooms and rates, and disconnected channels.",
      "Report no-shows and invalid cards to Booking.com.",
    ],
    calls: ["GET /booking_revisions/feed", "POST /booking_revisions/{id}/ack", "POST /webhooks"],
    links: [
      { label: "Bookings docs", href: `${API}/bookings-collection` },
      { label: "Webhooks", href: `${API}/webhook-collection` },
      { label: "Webhook signing", href: `${API}/webhook-collection/hmac-signing` },
    ],
  },
  {
    id: "channel-api",
    nav: "Channel mapping",
    title: "Channel setup and mapping",
    summary:
      "Build channel setup into your own interface with the Channel API. Your users connect and map channels inside your PMS and never need to see a Channex screen.",
    points: [
      "List available channels and read the settings each one needs.",
      "Test a connection, then load the channel's rooms and rates to map them.",
      "Check that a connection is ready, activate it, and later edit or deactivate it.",
      "Apply a markup or discount per channel. If you'd rather not build mapping screens, you can embed the Channex one.",
    ],
    calls: ["POST /channels/test_connection", "POST /channels/mapping_details", "POST /channels/{id}/activate"],
    links: [
      { label: "Channel API docs", href: CHANNEL_API_URL },
      { label: "Embeddable mapping screen", href: `${API}/channel-iframe` },
    ],
  },
  {
    id: "availability-rules",
    nav: "Availability rules",
    title: "Availability rules per channel",
    summary:
      "Control how much availability selected channels receive, for the room types and dates you choose.",
    points: [
      "Close out a channel for a date range.",
      "Cap availability, so a channel sees at most 5 rooms when you have 10.",
      "Hold rooms back with an offset, so a channel sells out while you still have rooms left.",
    ],
    calls: ["POST /channel_availability_rules"],
    links: [
      { label: "Availability Rules API docs", href: `${API}/availability-rules-collection` },
      { label: "Examples", href: `${APP}/availability-rules` },
    ],
  },
  {
    id: "airbnb-api",
    nav: "Airbnb",
    title: "Airbnb API",
    summary: "Handle Airbnb-specific work from your PMS once a host's account is connected.",
    points: [
      "Accept or decline reservation and alteration requests. Pre-approve inquiries or answer them with a special offer.",
      "Turn promotions on or off for a listing and set blackout dates where supported.",
      "Change listing settings such as lead time, fees, Instant Book rules, check-in times and cancellation policies.",
      "Publish or unpublish a listing.",
    ],
    calls: ["POST /live_feed/{id}/resolve"],
    links: [
      { label: "Listing settings docs", href: `${API}/airbnb-api` },
      { label: "Booking requests", href: `${API}/airbnb-api/manage-a-booking-requests` },
      { label: "Promotions", href: `${API}/airbnb-api/promotions-api` },
    ],
  },
  {
    id: "messages-reviews",
    nav: "Messages & Reviews",
    title: "Messages & Reviews",
    summary:
      "A paid add-on for guest messages and reviews from Booking.com, Airbnb and Expedia. You turn it on per property.",
    points: [
      "Read and send guest messages, including attachments, with a webhook when a guest writes.",
      "Read reviews and reply to them. On Airbnb you can also review the guest.",
      "Get overall and per-channel review scores for a property.",
      "Expedia bookings made through Expedia Partner Solutions don't support messaging.",
    ],
    calls: ["POST /message_threads/{id}/messages", "POST /reviews/{id}/reply"],
    links: [
      { label: "Messages docs", href: `${API}/messages-collection` },
      { label: "Reviews docs", href: `${API}/reviews-collection` },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    id: "properties-groups",
    nav: "Properties & groups",
    title: "Multiple properties and groups",
    summary:
      "Manage hotels and vacation rentals for all your customers through one integration, and organise them into groups.",
    points: [
      "Create properties, room types and rate plans through the API.",
      "Put a property in one or more groups, and give a user access to every property in a group.",
      "Limit an API key to selected properties, for example when a third-party revenue management tool needs access.",
      "Set a minimum and maximum price per property to reject updates outside that range.",
    ],
    calls: ["POST /properties", "POST /groups", "POST /group_users"],
    links: [
      { label: "Properties docs", href: `${API}/hotels-collection` },
      { label: "Groups", href: `${API}/groups-collection` },
      { label: "API keys", href: `${APP}/api-key-access` },
    ],
  },
  {
    id: "logs",
    nav: "Logs",
    title: "Logs for troubleshooting",
    summary:
      "Trace an overbooking or a wrong price in the Channex dashboard. Property and channel logs are kept for 3 months.",
    points: [
      "Property logs show each update to availability, prices or restrictions, including the request and whether it succeeded.",
      "The change log shows the history of a single value in the inventory calendar and who changed it.",
      "Channel logs show what was sent to a channel, what came back and how long it took.",
      "Your PMS can receive sync errors by webhook as they happen.",
    ],
    links: [
      { label: "Property logs docs", href: `${APP}/property-tasks` },
      { label: "Change log", href: `${APP}/change-log-feature` },
      { label: "Channel log", href: `${APP}/channel-actions-log` },
    ],
  },
];

export interface CardOption {
  title: string;
  text: string;
  cost?: string;
  links: FeatureLink[];
}

export const cardIntro =
  "When an OTA sends a guest card or virtual card with a booking, Channex stores it. Your PMS doesn't have to receive the full card number. You have four options.";

export const cardOptions: CardOption[] = [
  {
    title: "Charge through Channex with Stripe",
    text: "The Payment Application connects a property's Stripe account. Your PMS then uses the Channex API to pre-authorise, charge and refund, without handling the full card number.",
    cost: "Channex takes a fee from the connected Stripe account on each charge.",
    links: [
      { label: "Payment Application docs", href: `${API}/payment-application-api` },
      { label: "Ask about the fee", href: "/contact" },
    ],
  },
  {
    title: "Send the card to your Stripe account",
    text: "The Stripe tokenisation app passes the card from Channex to your PMS's Stripe account and returns a token. You charge it with your own Stripe integration.",
    cost: `${TOKENISATION_PRICE}.`,
    links: [{ label: "Stripe tokenisation docs", href: `${API}/stripe-tokenization-app` }],
  },
  {
    title: "View the card in Channex",
    text: "With the PCI app, users you choose can view a booking's card in Channex after a second verification step. Every view is logged.",
    cost: "Free.",
    links: [{ label: "PCI app guide", href: `${DOCS_URL}/app-guide/pci-app` }],
  },
  {
    title: "Receive full card details",
    text: "You need your own PCI compliance or a third-party PCI tokenisation service. We ask for a Level 1 or Level 2 SAQ D (Service Provider) attestation of compliance, no older than 12 months, or your tokenisation provider's attestation. Details come from a separate endpoint, and only until you acknowledge the booking.",
    links: [
      { label: "Guide to PCI", href: `${GUIDES}/guide-to-pci` },
      { label: "Secure endpoint", href: `${API}/bookings-collection#notes-about-guarantee-details` },
    ],
  },
];

export const cardRetention = "Channex deletes card details 7 days after checkout, or 7 days after cancellation.";
export const cardRetentionLink: FeatureLink = { label: "Retention periods", href: `${GUIDES}/channex-retention-periods` };

export const developerTools: { title: string; text: string; code?: string; links: FeatureLink[] }[] = [
  {
    title: "Free sandbox",
    text: "Sign up for the staging server without a sales call and build against the API before you go live.",
    links: [{ label: "Open staging", href: "https://staging.channex.io/" }],
  },
  {
    title: "Test bookings",
    text: "Use shared Booking.com test properties, or create, modify and cancel test bookings with the staging-only Booking CRS API.",
    links: [
      { label: "Booking.com test accounts", href: `${GUIDES}/test-account-for-booking.com` },
      { label: "Booking CRS API", href: `${API}/booking-crs-api` },
    ],
  },
  {
    title: "Docs and OpenAPI spec",
    text: "Public REST API docs, connection examples for individual channels and an OpenAPI specification.",
    links: [
      { label: "API reference", href: `${API}/api-reference` },
      { label: "OpenAPI spec", href: "https://openapi.channex.io/public/openapi.json" },
    ],
  },
  {
    title: "Docs for AI assistants",
    text: "AI coding assistants can search and read the docs through an MCP server. Add .md to any docs URL to get Markdown.",
    code: DOCS_MCP_URL,
    links: [
      { label: "Docs index", href: `${DOCS_URL}/llms.txt` },
      { label: "Build guide", href: INTEGRATION_GUIDE_PATH },
    ],
  },
];

export const automationNote =
  "Optional apps also connect Channex to Zapier and Make.com.";
export const automationLink: FeatureLink = { label: "Applications API", href: `${API}/applications-api` };
export const certificationLink: FeatureLink = { label: "Certification tests", href: `${API}/pms-certification-tests` };

export const exampleChannels: FeatureLink[] = [
  { label: "Booking.com", href: "/integrations/booking-com" },
  { label: "Airbnb", href: "/integrations/airbnb" },
  { label: "Expedia", href: "/integrations/expedia" },
  { label: "Agoda", href: "/integrations/agoda" },
  { label: "Trip.com", href: "/integrations/trip-com" },
  { label: "Hotelbeds", href: "/integrations/hotelbeds" },
];
