import { CHANNEL_API_URL, INTEGRATION_GUIDE_PATH } from "@/data/integration-copy";
import { SITE_URL } from "@/lib/seo";

// Implementation advice for anyone integrating a PMS, with or without an AI
// coding assistant. Shared by the page and its Markdown mirror. Text in
// `backticks` renders as inline code. Payload shapes and numeric limits live
// in the API docs on purpose, so this page doesn't go stale alongside them.

const DOCS = "https://docs.channex.io";
const API = `${DOCS}/api-v.1-documentation`;

export const guideTitle = "Build your Channex integration";
export const guideDescription = "Practical advice for integrating a PMS with the Channex API, written for developers and any AI coding assistant.";
export const guideIntro = "Advice for building a Channex integration into your PMS, whether you write the code yourself or work with an AI coding assistant. It covers the design decisions and common mistakes. Take exact endpoints, payloads and limits from the API documentation.";

export const starterPrompt = `Help me integrate this PMS codebase with the Channex channel manager API.

1. Read ${SITE_URL}${INTEGRATION_GUIDE_PATH}.md and follow it.
2. Read ${DOCS}/api-v.1-documentation/pms-certification-tests.md before designing anything.
3. Get every endpoint and payload from ${DOCS}/llms.txt. Add .md to any docs page URL for Markdown. Don't write payloads from memory.
4. First, explain how this codebase models rooms, rates, money, bookings and changes, and propose where the integration hooks in. Ask me about anything unclear. Wait for my approval before writing code.
5. Build it inside the PMS's real update paths. Don't write standalone scripts to pass certification.
6. Use only https://staging.channex.io and read the API key from an environment variable.`;

export interface GuideSection {
  id: string;
  title: string;
  intro: string;
  points: { title: string; text: string }[];
  check?: string;
  links: { label: string; href: string }[];
}

export const guideSections: GuideSection[] = [
  {
    id: "working-with-ai",
    title: "Working with an AI assistant",
    intro: "Any assistant that can read documentation and your codebase can help. These habits apply to all of them.",
    points: [
      { title: "Give it the current docs.", text: "Models often guess payloads from older examples. Point the assistant at the documentation index, and add `.md` to any docs page URL to get Markdown. Assistants that support MCP can also use the docs MCP server." },
      { title: "Ask for a plan first.", text: "Have the assistant explain how your PMS works and where it intends to hook in before it writes code." },
      { title: "Build in small, testable steps.", text: "Finish and verify one part against staging before starting the next: API client, ID mapping, outbound updates, then inbound bookings." },
      { title: "Keep the code in your PMS.", text: "Certification checks that real actions in your PMS trigger updates. Standalone scripts or a separate test UI built to pass the scenarios will fail the live review." },
      { title: "Review what it writes.", text: "You will be asked to explain your update and recovery logic during certification, so make sure someone on your team understands it." },
    ],
    links: [
      { label: "Docs index for AI", href: `${DOCS}/llms.txt` },
      { label: "Certification tests", href: `${API}/pms-certification-tests` },
    ],
  },
  {
    id: "understand-your-pms",
    title: "Understand your PMS first",
    intro: "An integration translates between two data models. Answer these questions before writing code.",
    points: [
      { title: "Rooms.", text: "Channex sells room types with a count of rooms. If your PMS tracks individual rooms, add them up per type for availability and plan how inbound bookings get assigned to a room." },
      { title: "Prices.", text: "Channex needs a concrete price for each date. Find where that number comes from, whether a rate table, a formula or manual overrides. The price your staff see should be the price you send." },
      { title: "Money.", text: "Channex accepts rates as a decimal string (`\"200.00\"`) or as an integer in the currency's minor units (`20000` for 200.00 USD). Bookings return decimal strings. Convert in one place, at the API boundary." },
      { title: "Bookings.", text: "Create, change and cancel bookings through your PMS's existing business logic, so audit trails and events still run." },
      { title: "Changes.", text: "Find the events or hooks that fire when availability, prices or restrictions change. Certification expects updates driven by those changes, so add them if your PMS has none." },
      { title: "Stored state.", text: "Everything you send to Channex should come from data that survives a restart." },
    ],
    links: [{ label: "PMS integration guide", href: `${DOCS}/guides/pms-integration-guide` }],
  },
  {
    id: "api-client",
    title: "1. API client",
    intro: "Start with a thin client that the rest of the integration shares.",
    points: [
      { title: "Use staging.", text: "Build against `https://staging.channex.io/api/v1`. Production is a separate environment at `https://app.channex.io/api/v1`." },
      { title: "Protect the API key.", text: "Send it in the `user-api-key` header from your server only. Keep it in environment variables or a secret store, out of source control, browser code and AI chat prompts." },
      { title: "Handle errors in one place.", text: "Unwrap the `data` envelope and handle the `errors` object. Its `details` field is optional and its shape varies." },
      { title: "Respect rate limits.", text: "On a `429`, wait for the time given in `Retry-After`. Back off and retry on `5xx` errors. Never drop an update silently." },
      { title: "Make it testable.", text: "Let tests stub the HTTP layer." },
    ],
    check: "`GET /properties` succeeds with your staging key.",
    links: [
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
      { title: "Create in order.", text: "Create the property, then its room types, then its rate plans. Set `property_type` and `timezone` on every property. Certification requires both." },
      { title: "Make setup safe to rerun.", text: "Create a record when no mapping exists and update it when one does, so running setup twice doesn't create duplicates." },
      { title: "Mirror what you really sell.", text: "If your PMS has one price per room type, start with one rate plan. Add more only when your PMS models them." },
      { title: "Keep later changes in sync.", text: "Handle rooms and rates added, edited or removed after the first setup. Remove them in Channex before removing them in your PMS, because Channex refuses to delete anything still mapped to a channel." },
    ],
    check: "List the room types and rate plans for the property in Channex and confirm they match your PMS.",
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
      { title: "Queue and batch.", text: "Write changes to a queue or outbox and let a worker send them, outside the user's save request. Combine a burst of edits for one property into as few requests as possible. These endpoints have a per-property rate limit." },
      { title: "Use date ranges.", text: "Merge consecutive dates with identical values into one `date_from` and `date_to` entry." },
      { title: "Keep a full sync for setup and recovery.", text: "Support one full sync of 500 days, sent as one availability request and one restrictions request. A scheduled full sync is allowed at most once every 24 hours, off peak. Repeated full syncs on a timer fail certification." },
      { title: "Calculate availability carefully.", text: "Count holds and blocks as unavailable, ignore cancelled bookings, and never send less than 0. Send updates for a property in order, so an older count can't overwrite a newer one." },
      { title: "Skip past dates.", text: "Use the property's timezone to decide what today is." },
      { title: "Read the warnings.", text: "An update can return `200` and still reject some values. Check `meta.warnings` in the response and log the task ID." },
    ],
    check: "Change a price and add a booking in your PMS, then read the values back with `GET /availability` and `GET /restrictions`. The second one requires `filter[restrictions]`.",
    links: [
      { label: "Availability and rates", href: `${API}/ari` },
      { label: "Best practices", href: `${DOCS}/guides/best-practices-guide` },
    ],
  },
  {
    id: "bookings",
    title: "4. Receive bookings",
    intro: "Bookings arrive as revisions with the status `new`, `modified` or `cancelled`. Use webhooks for speed and the revisions feed as a backup.",
    points: [
      { title: "Treat a webhook as a signal.", text: "Verify its signature, take the `revision_id` from the `booking` event and fetch the revision with `GET /booking_revisions/{id}`. A global webhook covers every property on the account." },
      { title: "Poll the feed as a backup.", text: "Call `GET /booking_revisions/feed?order[inserted_at]=asc` every 15–20 minutes. One call covers all properties your key can access. Keep going until the feed is empty." },
      { title: "Save first, then acknowledge.", text: "Call `POST /booking_revisions/{id}/ack` only after the revision is stored durably, including guest contact details. Channex removes those details from API responses once a revision is acknowledged." },
      { title: "Acknowledge promptly.", text: "A revision left unacknowledged for 30 minutes triggers a warning. If one revision fails, store it for retry, alert someone and carry on with the others." },
      { title: "Make repeats harmless.", text: "Track both the revision ID and the `booking_id`, so a redelivery can't create a second booking or reduce availability twice." },
      { title: "Handle every status.", text: "Apply new bookings, modifications and cancellations, then send the recalculated availability for the affected dates." },
      { title: "Never drop a booking.", text: "If no room is free, save the booking anyway and flag it as an overbooking. Check `property_id` on each revision and alert on any property or room you can't match." },
      { title: "Expect gaps in the data.", text: "Fields can be missing. One booking can hold several rooms. Keep `ota_name` and `ota_reservation_code` so staff can find the booking with the OTA." },
      { title: "Plan recovery.", text: "Don't poll `GET /bookings` routinely. Prepare a one-off way to pull missed bookings after an outage and reuse the same saving logic." },
    ],
    check: "Create, modify and cancel a booking with the Booking.com test account or the Booking CRS app in staging, and confirm each change reaches your PMS.",
    links: [
      { label: "Bookings", href: `${API}/bookings-collection` },
      { label: "Webhooks", href: `${API}/webhook-collection` },
      { label: "Webhook signing", href: `${API}/webhook-collection/hmac-signing` },
      { label: "Booking.com test account", href: `${DOCS}/guides/test-account-for-booking.com` },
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
    check: "Connect a test channel from your PMS interface and confirm a test booking arrives mapped to the right room.",
    links: [
      { label: "Channel API", href: CHANNEL_API_URL },
      { label: "Booking.com example", href: `${DOCS}/channel-api-examples/booking.com` },
      { label: "Airbnb example", href: `${DOCS}/channel-api-examples/airbnb` },
    ],
  },
  {
    id: "health",
    title: "Keep it healthy",
    intro: "A successful response doesn't prove both systems agree. Build a way to check.",
    points: [
      { title: "Add a health check.", text: "Confirm the key works, every room and rate is mapped, a sample of availability and prices matches Channex, the feed has no backlog and the last queued update succeeded." },
      { title: "Alert on problems.", text: "Subscribe to the `sync_error`, `non_acked_booking` and unmapped booking webhooks, and alert if your own queue or poller stops." },
      { title: "Log enough to trace a change.", text: "Record task IDs and revision IDs. Keep API keys and guest details out of logs." },
    ],
    links: [
      { label: "Certification tests", href: `${API}/pms-certification-tests` },
      { label: "Going live with your first property", href: "/connect-first-property#go-live" },
    ],
  },
];
