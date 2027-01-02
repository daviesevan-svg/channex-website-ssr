import { CHANNEL_API_URL, CONTENT_ROADMAP, INTEGRATION_GUIDE_PATH, limitations } from "@/data/integration-copy";
import { HOTEL_BASE_RATE, PLATFORM_FEE, VR_BASE_RATE } from "@/data/pricing";
import { SITE_URL } from "@/lib/seo";

// The single detailed guide for anyone integrating a PMS, with or without an
// AI coding assistant, from scoping to the first live property. Shared by the
// page and its Markdown mirror. Text in `backticks` renders as inline code.
// Payload shapes and numeric limits live in the API docs on purpose, so this
// page doesn't go stale alongside them.

const DOCS = "https://docs.channex.io";
const API = `${DOCS}/api-v.1-documentation`;
const CERTIFICATION = `${API}/pms-certification-tests`;

export const guideTitle = "Build your Channex integration";
export const guideDescription = "The detailed guide to integrating a PMS with the Channex API, from scoping and certification to your first live property. Works with any AI assistant.";
export const guideIntro = "The detailed path from an empty staging account to your first live property, whether you write the code yourself or work with an AI coding assistant. It covers scope, the build, OTA authorization, certification and going live. Take exact endpoints, payloads and limits from the API documentation.";

export const starterPrompt = `Help me integrate this PMS codebase with the Channex channel manager API.

1. Read ${SITE_URL}${INTEGRATION_GUIDE_PATH}.md and follow it.
2. Read ${DOCS}/api-v.1-documentation/pms-certification-tests.md before designing anything.
3. Get every endpoint and payload from ${DOCS}/llms.txt. Add .md to any docs page URL for Markdown. Don't write payloads from memory.
4. First, explain how this codebase models rooms, rates, money, bookings and changes, and propose where the integration hooks in. Ask me about anything unclear. Wait for my approval before writing code.
5. Build it inside the PMS's real update paths. Don't write standalone scripts to pass certification.
6. Poll only the booking revisions feed, as a backup to webhooks, with one call for all properties. Never poll per property or poll other endpoints such as properties, channels or messages.
7. Use only https://staging.channex.io and read the API key from an environment variable.`;

export interface GuideSection {
  id: string;
  /** Anchor from the retired /connect-first-property page. Browsers carry the
   *  fragment across its redirect, so the old ID has to exist here. */
  alias?: string;
  title: string;
  /** Draws attention to the section on the page. */
  highlight?: boolean;
  intro: string;
  points: { title: string; text: string }[];
  code?: { label: string; text: string };
  check?: string;
  links: { label: string; href: string }[];
}

export const guideSections: GuideSection[] = [
  {
    id: "certification-failures",
    title: "Common certification failures",
    highlight: true,
    intro: "Avoid these mistakes from the start. They fail certification or break the API rate limits.",
    points: [
      { title: "Polling the booking feed per property.", text: "Call `GET /booking_revisions/feed` once for all properties, without `filter[property_id]`. Never loop over properties." },
      { title: "Polling other endpoints.", text: "Don't poll properties, channels, messages or other endpoints. Your PMS created its properties and channels, so keep your own copy of that data. Use webhooks for events such as new messages or channel changes, and fetch only when a webhook or a user action calls for it. The booking feed is the only endpoint to poll, as a backup to webhooks." },
      { title: "Polling your own database for changes.", text: "Detect changes to availability, rates and restrictions when they happen, through events or hooks in your PMS." },
      { title: "Repeated full syncs.", text: "Send only what changed. Running a full sync on a frequent timer fails certification." },
      { title: "No queue or batching.", text: "Calling the API from the save handler, or once per date or rate, fails. Queue changes and combine them into as few requests as possible." },
      { title: "Dropping updates on errors.", text: "Back off and retry after `429` and `5xx` responses." },
      { title: "Standalone scripts or a test UI.", text: "Every test is repeated on a live call from your real PMS. Scripts, Postman collections and screens built only for certification fail there." },
      { title: "Missing property type or timezone.", text: "A property without `property_type` and `timezone` fails before any other test." },
    ],
    links: [
      { label: "What certification rejects", href: `${CERTIFICATION}#prepare-your-tests` },
      { label: "Polling patterns to remove", href: `${DOCS}/upcoming-changes#strict-api-rate-limits` },
    ],
  },
  {
    id: "working-with-ai",
    title: "Working with an AI assistant",
    intro: "Any assistant that can read documentation and your codebase can help. These habits apply to all of them.",
    points: [
      { title: "Give it the current docs.", text: "Models often guess payloads from older examples. Point the assistant at the documentation index, and add `.md` to any docs page URL to get Markdown. Assistants that support MCP can also use the docs MCP server." },
      { title: "Ask for a plan first.", text: "Have the assistant explain how your PMS works and where it intends to hook in before it writes code." },
      { title: "Build in small, testable steps.", text: "Finish and verify one part against staging before starting the next: API client, ID mapping, outbound updates, then inbound bookings." },
      { title: "Review what it writes.", text: "You will be asked to explain your update and recovery logic during certification, so make sure someone on your team understands it. Generated code still needs testing and maintenance." },
      { title: "Leave the human steps to people.", text: "A property owner authorizes the OTA connection and the Channex team reviews your integration on a live call. A build that took hours can still wait on both." },
    ],
    links: [
      { label: "Docs index for AI", href: `${DOCS}/llms.txt` },
    ],
  },
  {
    id: "scope",
    alias: "fit",
    title: "Choose your scope",
    intro: "Channex works with commercial PMS products, booking engines and in-house property software. Decide what the first version covers before you build.",
    points: [
      { title: "Start with the core.", text: "Send availability, rates and restrictions, and receive new bookings, modifications and cancellations. This is what certification tests." },
      { title: "Pick your first channels.", text: "Each channel has its own connection steps and supports a different set of features. Read the guide for every channel you plan to offer." },
      { title: "Decide how users connect channels.", text: "Build channel setup and mapping into your own interface with the Channel API, so your users stay in your product. As an alternative, embed the Channex mapping screen with a one-time access token." },
      { title: "Add messaging and reviews if you need them.", text: "Both are available through the optional Messages & Reviews add-on, enabled per property. Messaging and reviews currently cover Booking.com, Expedia and Airbnb. Use the `message` and `review` webhooks to hear about new items." },
      { title: "Decide about card details.", text: "Channex passes card details only to partners that are PCI compliant or use a third-party PCI tokenisation service. You can integrate without them." },
    ],
    links: [
      { label: "Supported channels", href: "/integrations" },
      { label: "Channel API", href: CHANNEL_API_URL },
      { label: "Embeddable mapping screen", href: `${API}/channel-iframe` },
      { label: "Messages", href: `${API}/messages-collection` },
      { label: "Reviews", href: `${API}/reviews-collection` },
      { label: "PCI guide", href: `${DOCS}/guides/guide-to-pci` },
    ],
  },
  {
    id: "limitations",
    title: "What Channex doesn’t support yet",
    intro: "Check these limits against what your users expect.",
    points: [
      ...limitations.map(({ title, description }) => ({ title: `${title}.`, text: description })),
      { title: "Roadmap.", text: CONTENT_ROADMAP },
    ],
    links: [{ label: "Discuss your requirements", href: "/contact" }],
  },
  {
    id: "understand-your-pms",
    title: "Understand your PMS first",
    intro: "An integration translates between two data models. Answer these questions before writing code.",
    points: [
      { title: "Rooms.", text: "Channex sells room types with a count of rooms. If your PMS tracks individual rooms, add them up per type for availability and plan how inbound bookings get assigned to a room." },
      { title: "Vacation rentals.", text: "Follow how the rentals appear on the OTA. A separately listed apartment is normally its own property with one room type and a count of 1. Apartments listed together as one Booking.com hotel belong in one property." },
      { title: "Prices.", text: "Channex needs a concrete price for each date. Find where that number comes from, whether a rate table, a formula or manual overrides. The price your staff see should be the price you send." },
      { title: "Money.", text: "Channex accepts rates as a decimal string (`\"200.00\"`) or as an integer in the currency's minor units (`20000` for 200.00 USD). Bookings return decimal strings. Convert in one place, at the API boundary." },
      { title: "Bookings.", text: "Create, change and cancel bookings through your PMS's existing business logic, so audit trails and events still run." },
      { title: "Changes.", text: "Find the events or hooks that fire when availability, prices or restrictions change. Add them if your PMS has none." },
      { title: "Stored state.", text: "Everything you send to Channex should come from data that survives a restart." },
    ],
    links: [
      { label: "PMS integration guide", href: `${DOCS}/guides/pms-integration-guide` },
      { label: "Modeling hotels and rentals", href: `${API}/hotels-collection#modeling-hotels-and-vacation-rentals` },
    ],
  },
  {
    id: "api-client",
    alias: "sandbox",
    title: "1. API client",
    intro: "Start with a thin client that the rest of the integration shares.",
    points: [
      { title: "Use staging.", text: "Create a free staging account and an API key, then build against `https://staging.channex.io/api/v1`. Production is a separate environment at `https://app.channex.io/api/v1`." },
      { title: "Protect the API key.", text: "Send it in the `user-api-key` header from your server only. Keep it in environment variables or a secret store, out of source control, browser code and AI chat prompts." },
      { title: "Handle errors in one place.", text: "Unwrap the `data` envelope and handle the `errors` object. Its `details` field is optional and its shape varies." },
      { title: "Respect rate limits.", text: "On a `429`, wait for the time given in `Retry-After`. Back off and retry on `5xx` errors." },
      { title: "Make it testable.", text: "Let tests stub the HTTP layer." },
    ],
    code: {
      label: "First request",
      text: `# Set CHANNEX_API_KEY to your staging API key.
curl --fail-with-body 'https://staging.channex.io/api/v1/properties' \\
  --header "user-api-key: $CHANNEX_API_KEY" \\
  --header 'Accept: application/json'`,
    },
    check: "Run `GET /properties` once and confirm it succeeds with your staging key. An empty list is expected before you create any properties.",
    links: [
      { label: "API key setup", href: `${DOCS}/application-documentation/api-key-access` },
      { label: "API reference", href: `${API}/api-reference` },
      { label: "Rate limits", href: `${API}/rate-limits` },
    ],
  },
  {
    id: "mapping",
    title: "2. Properties, rooms and ID mapping",
    intro: "Channex gives every property, room type and rate plan its own ID. Your PMS has to remember which one belongs to which.",
    points: [
      { title: "Store a mapping.", text: "Keep a table in your database that links each local ID to its Channex ID, for properties, room types, rate plans and bookings." },
      { title: "Create in order.", text: "Create the property, then its room types, then its rate plans. Set `property_type` and `timezone` on every property. `property_type` decides whether a property is billed as a hotel or a vacation rental." },
      { title: "Make setup safe to rerun.", text: "Create a record when no mapping exists and update it when one does, so running setup twice doesn't create duplicates." },
      { title: "Mirror what you really sell.", text: "If your PMS has one price per room type, start with one rate plan. Add more only when your PMS models them." },
      { title: "Keep later changes in sync.", text: "Handle rooms and rates added, edited or removed after the first setup. Remove them in Channex before removing them in your PMS, because Channex refuses to delete anything still mapped to a channel." },
    ],
    check: "While testing, list the room types and rate plans for the property in Channex once and confirm they match your PMS.",
    links: [
      { label: "Properties", href: `${API}/hotels-collection` },
      { label: "Room types", href: `${API}/room-types-collection` },
      { label: "Rate plans", href: `${API}/rate-plans-collection` },
    ],
  },
  {
    id: "outbound",
    title: "3. Send availability, rates and restrictions",
    intro: "Send availability per room type to `POST /availability`, and rates and restrictions per rate plan to `POST /restrictions`, as separate requests.",
    points: [
      { title: "Send only what changed.", text: "A booking changes availability. A price edit changes that rate on those dates. Updates are partial, so sending only `rate` leaves restrictions untouched." },
      { title: "Queue and batch.", text: "Write changes to a queue or outbox and let a worker send each burst of edits for a property together. These endpoints have a per-property rate limit." },
      { title: "Use date ranges.", text: "Merge consecutive dates with identical values into one `date_from` and `date_to` entry." },
      { title: "Keep a full sync for setup and recovery.", text: "Support one full sync of 500 days, sent as one availability request and one restrictions request. A scheduled full sync is allowed at most once every 24 hours, off peak." },
      { title: "Calculate availability carefully.", text: "Count holds and blocks as unavailable, ignore cancelled bookings, and never send less than 0. Send updates for a property in order, so an older count can't overwrite a newer one." },
      { title: "Skip past dates.", text: "Use the property's timezone to decide what today is." },
      { title: "Read the warnings.", text: "An update can return `200` and still reject some values. Check `meta.warnings` in the response and log the task ID." },
    ],
    check: "While testing, change a price and add a booking in your PMS, then manually read the values back with `GET /availability` and `GET /restrictions`. The second one requires `filter[restrictions]`. Don't build this readback into a routine job.",
    links: [
      { label: "Update availability", href: `${API}/ari/update-availability-api` },
      { label: "Update rates and restrictions", href: `${API}/ari/update-restrictions-api` },
      { label: "Best practices", href: `${DOCS}/guides/best-practices-guide` },
    ],
  },
  {
    id: "bookings",
    title: "4. Receive bookings",
    intro: "Bookings arrive as revisions with the status `new`, `modified` or `cancelled`. The certification checklist expects a webhook endpoint and an acknowledgement flow. Poll the revisions feed as a backup.",
    points: [
      { title: "Set up a webhook.", text: "Subscribe to the `booking` event and set `is_active`, because a new webhook stays inactive otherwise. A global webhook covers every property on the account." },
      { title: "Treat a webhook as a signal.", text: "Verify its signature, take the `revision_id` from the event and fetch the revision with `GET /booking_revisions/{id}`." },
      { title: "Poll the feed as a backup.", text: "Call `GET /booking_revisions/feed?order[inserted_at]=asc` every 15–20 minutes, with one call for all properties. If more revisions are waiting, keep fetching and acknowledging until the feed is empty." },
      { title: "Save first, then acknowledge.", text: "Call `POST /booking_revisions/{id}/ack` only after the revision is stored durably, including guest contact details. Channex removes those details from API responses once a revision is acknowledged. Replying to the webhook doesn't acknowledge anything." },
      { title: "Acknowledge promptly.", text: "A revision left unacknowledged for 30 minutes triggers a warning. If one revision fails, store it for retry, alert someone and carry on with the others." },
      { title: "Make repeats harmless.", text: "Track both the revision ID and the `booking_id`, so a redelivery can't create a second booking or reduce availability twice." },
      { title: "Handle every status.", text: "Apply new bookings, modifications and cancellations, then send the recalculated availability for the affected dates. Channex also reduces availability itself when a new booking arrives, so calculate from your own inventory." },
      { title: "Never drop a booking.", text: "If no room is free, save the booking anyway and flag it as an overbooking. Check `property_id` on each revision and alert on any property or room you can't match." },
      { title: "Expect gaps in the data.", text: "Fields can be missing. One booking can hold several rooms. Keep `ota_name` and `ota_reservation_code` so staff can find the booking with the OTA." },
      { title: "Plan recovery.", text: "Prepare a one-off, manually started way to pull missed bookings after an outage and reuse the same saving logic." },
    ],
    check: "Create, modify and cancel a booking with a Booking.com test account or the Booking CRS app in staging, and confirm each change reaches your PMS.",
    links: [
      { label: "Webhooks", href: `${API}/webhook-collection` },
      { label: "Create a webhook", href: `${API}/webhook-collection/create-webhook-api` },
      { label: "Webhook signing", href: `${API}/webhook-collection/hmac-signing` },
      { label: "Booking revisions feed", href: `${API}/bookings-collection#booking-revisions-feed` },
      { label: "Acknowledge a revision", href: `${API}/bookings-collection#acknowledge-booking-revision-receiving` },
      { label: "Booking.com test accounts", href: `${DOCS}/guides/test-account-for-booking.com` },
    ],
  },
  {
    id: "channels",
    title: "5. Connect channels from your PMS",
    intro: "The Channel API lets you build channel setup and mapping into your own interface.",
    points: [
      { title: "Follow the common flow.", text: "Read the channel's settings with `GET /channels/adapter`, test them with `POST /channels/test_connection`, load the OTA's rooms and rates with `POST /channels/mapping_details`, then create the connection with `POST /channels`." },
      { title: "Activate separately.", text: "New connections start disabled. Run `check_readiness`, then `activate`. Deactivate a connection before deleting it." },
      { title: "Check each channel's guide.", text: "Settings and mapping fields differ, and some channels skip or reorder steps. Airbnb uses OAuth, for example. Keep the data types the guide shows, since form inputs turn numbers into strings." },
      { title: "Send the full mapping on update.", text: "On `PUT /channels/{id}`, the `rate_plans` list replaces the stored mappings." },
      { title: "Catch conflicting mappings.", text: "Warn users before they submit if two of your rate plans point at the same OTA room and rate." },
    ],
    check: "While testing, connect a test channel from your PMS interface and confirm a test booking arrives mapped to the right room.",
    links: [
      { label: "Channel API", href: CHANNEL_API_URL },
      { label: "Booking.com example", href: `${DOCS}/channel-api-examples/booking.com` },
      { label: "Airbnb example", href: `${DOCS}/channel-api-examples/airbnb` },
    ],
  },
  {
    id: "access",
    title: "OTA authorization",
    intro: "Your PMS integrates once with Channex, and Channex maintains the OTA connections. For each live property, someone with access to its OTA account has to authorize Channex. Show these steps in your connection screen, and check the docs for other channels.",
    points: [
      { title: "Booking.com.", text: "In the extranet, the property opens Account, then Connectivity Provider, searches for the full word \"Channex\" and accepts. It then gives you its property ID. Once accepted, Booking.com clears availability and prices and waits for a full sync from Channex, so have the data ready first." },
      { title: "Expedia.", text: "In the extranet, the property opens Rooms and Rates, then Connectivity Settings, and chooses Channex for both connectivity and bookings. It then gives you its Expedia property ID." },
      { title: "Airbnb.", text: "Generate an OAuth connection link through the API. The owner opens it, signs in to Airbnb and approves, then returns to your `redirect_uri` with the new connection's ID. The link is valid for two hours. Map each listing one by one." },
      { title: "Plan around an existing channel manager.", text: "Agree the switch with the owner. Airbnb won't complete the connection while another channel manager or PMS is connected." },
      { title: "Ask the owner to do it.", text: "Booking.com and Expedia use two-factor authentication, so this step is easiest for the person who holds the account." },
    ],
    links: [
      { label: "Booking.com guide", href: `${DOCS}/channel-mapping-guides/booking.com` },
      { label: "Expedia guide", href: `${DOCS}/channel-mapping-guides/expedia` },
      { label: "Airbnb guide", href: `${DOCS}/channel-mapping-guides/airbnb` },
      { label: "Airbnb API example", href: `${DOCS}/channel-api-examples/airbnb` },
    ],
  },
  {
    id: "certification",
    title: "6. Pass certification",
    intro: "Certification is free and required before production. It checks that real actions in your PMS produce the right API calls.",
    points: [
      { title: "Pass the pre-flight check.", text: "Rule out the common failures at the top of this guide, and confirm your webhook, acknowledgement flow and ID mapping work." },
      { title: "Set up a test property.", text: "Create the staging property described in the tests. If your product has one unit or one rate, mirror that and say so in the form." },
      { title: "Run the scenarios in your PMS.", text: "They cover a full sync, price and availability changes, restrictions and booking delivery. Record the task ID from each response. Use varied, realistic values." },
      { title: "Submit the form.", text: "The form is linked from the certification docs. Include your task IDs, answer the extra questions and list anything your PMS doesn't support. Channex reviews the requests behind those IDs." },
      { title: "Join the live review.", text: "On a screen-sharing call, you perform actions in your PMS while Channex watches the API calls. Send someone who can show where the queue, retries and mapping live in your code." },
      { title: "Get the result.", text: "If you pass, Channex provides production access and the next steps. If you don't, you get specific feedback and rebuild that part." },
    ],
    links: [
      { label: "Certification process", href: `${CERTIFICATION}#certification-process` },
      { label: "Pre-flight check", href: `${CERTIFICATION}#pre-flight-check` },
      { label: "Test scenarios", href: `${CERTIFICATION}#execute-test-scenarios` },
    ],
  },
  {
    id: "go-live",
    title: "7. Go live with one property",
    intro: "Subscribe after certification, then connect a single property and watch it before adding more.",
    points: [
      { title: "Subscribe.", text: `Nothing is charged until you subscribe. After that, the $${PLATFORM_FEE} monthly platform fee applies even with 0 live properties, plus $${HOTEL_BASE_RATE} per connected hotel and $${VR_BASE_RATE.toFixed(2)} per vacation rental unit, before volume discounts and extras, excluding VAT.` },
      { title: "Set up production from scratch.", text: "Switch to `https://app.channex.io/api/v1` with a production API key. The billing account owner creates it once the subscription is active. Production is separate from staging, so create the property, rooms, rates, mappings and webhook there." },
      { title: "Load availability before connecting.", text: "Make sure the reservations and blocked dates already in your PMS are counted, then run a full sync to Channex. Activating a connection pushes everything Channex holds to the OTA." },
      { title: "Authorize, map and activate.", text: "Have the owner authorize Channex, map every room and rate the property sells, check the currency, and activate the connection." },
      { title: "Check the OTA itself.", text: "A success response from Channex doesn't prove the OTA shows the right values. Look at the channel logs and compare availability, prices and restrictions in the OTA extranet." },
    ],
    links: [
      { label: "Pricing", href: "/pricing" },
      { label: "Channel management", href: `${DOCS}/application-documentation/channels-management` },
      { label: "Channel log", href: `${DOCS}/application-documentation/channel-actions-log` },
    ],
  },
  {
    id: "import-reservations",
    title: "8. Import future reservations",
    intro: "A newly connected property usually has bookings made before the connection. Some channels, including Booking.com, Expedia and Airbnb, let you pull those in.",
    points: [
      { title: "Run the import after activating.", text: "If the connection's `actions` list includes `load_future_reservations`, call `POST /channels/{id}/execute/load_future_reservations`. For Airbnb, pass one `listing_id` at a time." },
      { title: "Send availability yourself.", text: "Imported bookings don't change availability in Channex. Save them in your PMS and send the recalculated counts for those dates." },
      { title: "Match what you already have.", text: "Compare imported bookings with existing records, for example by `ota_reservation_code`, so the same stay isn't created twice." },
      { title: "Expect less detail.", text: "Imported Booking.com reservations leave out taxes and fees, contact details such as email and phone, commission and card details." },
      { title: "Cover channels without an import.", text: "Make sure those reservations are in your PMS before you activate the connection." },
    ],
    check: "Every future reservation on the OTA exists once in your PMS, and availability for those dates matches in both.",
    links: [
      { label: "Booking.com import", href: `${DOCS}/channel-mapping-guides/booking.com#pull-future-reservations` },
      { label: "Import through the API", href: `${DOCS}/channel-api-examples/booking.com#actions` },
      { label: "Airbnb import", href: `${DOCS}/channel-api-examples/airbnb#id-7.-load-the-existing-reservations` },
    ],
  },
  {
    id: "health",
    alias: "operations",
    title: "Keep it healthy",
    intro: "Rely on webhooks and your own logs day to day. Keep a manual check for setup and troubleshooting.",
    points: [
      { title: "Add an on-demand health check.", text: "Let someone on your team run it when needed, for example after going live or an outage. It confirms the key works, every room and rate is mapped and a sample of availability and prices matches Channex. Don't put it on a schedule." },
      { title: "Alert on problems.", text: "Subscribe to the `sync_error`, `non_acked_booking`, `disconnect_channel` and unmapped booking webhooks, and alert from your own logs if your queue or feed poller stops. Send mapping problems to someone who can fix them quickly." },
      { title: "Keep failed updates.", text: "Hold them in your queue for recovery, and recalculate availability before resending so an old count can't reopen a booked room." },
      { title: "Watch inactive setup.", text: "Channex removes a channel that stays disabled for about a month and a property with no active channel for 90 days. The `channel_removal_warning` and `property_removal_warning` webhooks warn you first." },
      { title: "Log enough to trace a change.", text: "Record task IDs and revision IDs. Keep API keys and guest details out of logs." },
    ],
    links: [
      { label: "Webhook events", href: `${API}/webhook-collection#list-of-webhook-events-available` },
      { label: "Retention periods", href: `${DOCS}/guides/channex-retention-periods` },
      { label: "Service status", href: "https://status.channex.io/" },
    ],
  },
];
