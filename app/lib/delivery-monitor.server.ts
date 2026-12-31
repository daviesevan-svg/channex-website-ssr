import { env } from "cloudflare:workers";
import { ensureContactSchema } from "@/lib/contact.server";
import { notificationRecipient, sendMail, sparkpostGet } from "@/lib/mail.server";

// Daily check that enquiry emails are actually ARRIVING, reported to a different
// inbox from the one being checked. Runs from the same cron as the quarantine digest.
//
// Why this exists. In December 2026 the sales inbox was on SparkPost's
// suppression list for almost three weeks and roughly 300 enquiries never
// arrived. Nothing noticed: SparkPost accepts a send to a suppressed address,
// so every row said emailed = 1, and the one alarm we had (the digest) was
// being mailed to the same suppressed address.
//
// So two rules here. "Accepted by SparkPost" is never taken as "delivered":
// the check asks SparkPost for delivery events. And the alert goes to a second
// address: suppression is per address, so a block on the sales inbox doesn't
// stop it. If the second address is the blocked one, the sales inbox is told.
//
// What this can't report is SparkPost failing outright, since the alert is sent
// through it too. That case is only logged.

const HOUR = 3_600_000;
/** A little over a day, so consecutive daily runs overlap rather than leave a gap. */
const WINDOW_MS = 26 * HOUR;
/** Mail younger than this may not have a delivery event yet. */
const SETTLE_MS = 2 * HOUR;

interface MonitorEnv {
  DB?: D1Database;
  /** Where delivery alerts go. Must not be the inbox being checked. */
  ALERT_TO?: string;
}

const bindings = () => env as unknown as MonitorEnv;

const DEFAULT_ALERT_TO = "evan@channex.io";

export interface DeliveryFacts {
  recipient: string;
  /** Enquiries SparkPost accepted in the window. */
  accepted: number;
  /** Enquiries SparkPost refused outright in the window. */
  refused: number;
  /** Delivery events for the inbox in the window; null if we couldn't ask. */
  delivered: number | null;
  /** Suppression sources, empty when not listed; null if we couldn't ask. */
  suppressedBy: string[] | null;
  /** Where alerts normally go. */
  alertTo: string;
  /** The same for the alert address. */
  alertSuppressedBy: string[] | null;
  /** Why a lookup failed. */
  errors: string[];
}

/** Turns the facts into lines a person can act on. Empty means healthy. */
export function findProblems(f: DeliveryFacts): string[] {
  const problems: string[] = [];
  if (f.suppressedBy && f.suppressedBy.length > 0) {
    problems.push(
      `${f.recipient} is on SparkPost's suppression list (${f.suppressedBy.join(", ")}). ` +
        "Remove it in SparkPost under Recipients > Suppressions.",
    );
  }
  if (f.alertSuppressedBy && f.alertSuppressedBy.length > 0) {
    problems.push(
      `Alerts can't reach ${f.alertTo}: it is on SparkPost's suppression list (${f.alertSuppressedBy.join(", ")}). ` +
        "Remove it in SparkPost under Recipients > Suppressions.",
    );
  }
  if (f.refused > 0) {
    problems.push(`SparkPost refused ${f.refused} enquiry email(s) in the last day.`);
  }
  if (f.delivered !== null && f.delivered < f.accepted) {
    problems.push(
      `SparkPost accepted ${f.accepted} enquiry email(s) in the last day but reports only ${f.delivered} delivered to ${f.recipient}.`,
    );
  }
  // Not being able to look is reported too. Otherwise a key without read
  // access would look exactly like a healthy inbox.
  if (f.errors.length > 0) {
    problems.push(
      `Could not check delivery: ${f.errors.join("; ")}. ` +
        "The SparkPost API key needs read access to suppression lists and message events.",
    );
  }
  return problems;
}

async function readSuppression(recipient: string): Promise<{ sources: string[] | null; error?: string }> {
  const res = await sparkpostGet(`suppression-list/${encodeURIComponent(recipient)}`);
  // 404 is SparkPost's documented answer for "not on the list".
  if (res.status === 404) return { sources: [] };
  if (!res.ok) return { sources: null, error: `suppression list answered ${res.error}` };
  const entries = (res.body as { results?: { source?: string; type?: string }[] })?.results;
  if (!Array.isArray(entries)) return { sources: null, error: "suppression list gave an unexpected answer" };
  return { sources: entries.map((e) => [e.source, e.type].filter(Boolean).join(", ") || "no reason given") };
}

async function readDelivered(recipient: string, from: number): Promise<{ count: number | null; error?: string }> {
  const query = new URLSearchParams({
    recipients: recipient,
    events: "delivery",
    // The API takes whole seconds only.
    from: `${new Date(from).toISOString().slice(0, 19)}Z`,
    per_page: "1",
  });
  const res = await sparkpostGet(`events/message?${query}`);
  if (!res.ok) return { count: null, error: `message events answered ${res.error}` };
  const total = (res.body as { total_count?: number })?.total_count;
  if (typeof total !== "number") return { count: null, error: "message events gave an unexpected answer" };
  return { count: total };
}

async function sendAlert(to: string, text: string): Promise<boolean> {
  const mail = await sendMail({
    to,
    subject: "[Channex site] ACTION NEEDED: contact-form emails may not be arriving",
    text,
  });
  if (!mail.ok) console.error(`delivery-monitor: alert failed (${mail.error}), nobody was told:\n${text}`);
  return mail.ok;
}

export async function checkEnquiryDelivery(now = Date.now()): Promise<{ problems: string[]; alerted: boolean }> {
  const recipient = notificationRecipient();
  const alertTo = bindings().ALERT_TO || DEFAULT_ALERT_TO;
  const from = now - WINDOW_MS;
  const errors: string[] = [];
  let accepted = 0;
  let refused = 0;

  const db = bindings().DB;
  if (!db) {
    errors.push("no database binding");
  } else {
    try {
      await ensureContactSchema(db);
      // Quarantined rows are never emailed on purpose, so they don't count.
      const row = await db
        .prepare(
          `SELECT SUM(CASE WHEN emailed = 1 THEN 1 ELSE 0 END) AS accepted,
                  SUM(CASE WHEN emailed = 0 THEN 1 ELSE 0 END) AS refused
             FROM contact_enquiry
            WHERE ts >= ? AND ts < ?
              AND COALESCE(email_error, '') <> 'quarantined as spam'`,
        )
        .bind(from, now - SETTLE_MS)
        .first<{ accepted: number | null; refused: number | null }>();
      accepted = row?.accepted ?? 0;
      refused = row?.refused ?? 0;
    } catch (err) {
      errors.push(`database: ${String(err)}`);
    }
  }

  const [suppression, alertSuppression, delivery] = await Promise.all([
    readSuppression(recipient),
    readSuppression(alertTo),
    readDelivered(recipient, from),
  ]);
  // A Set because both suppression lookups usually fail for the same reason.
  for (const error of new Set([suppression.error, alertSuppression.error, delivery.error])) {
    if (error) errors.push(error);
  }

  const problems = findProblems({
    recipient,
    accepted,
    refused,
    delivered: delivery.count,
    suppressedBy: suppression.sources,
    alertTo,
    alertSuppressedBy: alertSuppression.sources,
    errors,
  });
  if (problems.length === 0) {
    console.log(`delivery-monitor: ok, ${accepted} accepted, ${delivery.count} delivered`);
    return { problems, alerted: false };
  }

  const alerted = await sendAlert(
    alertSuppression.sources?.length ? recipient : alertTo,
    [
      "The daily check of the Channex website's contact form found a problem:",
      "",
      ...problems.map((p) => `- ${p}`),
      "",
      "Every enquiry is still saved in the contact_enquiry table of the channex-website D1 database.",
    ].join("\n"),
  );
  return { problems, alerted };
}
