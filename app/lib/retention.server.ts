import { env } from "cloudflare:workers";
import { ensureContactSchema } from "@/lib/contact.server";
import { INFRASTRUCTURE_SIGNALS } from "@/lib/digest.server";
import { SPAM_THRESHOLD } from "@/lib/spam.server";

// Deletes contact-form submissions once we no longer need them. Runs from the
// same daily cron as the quarantine digest (see workers/app.ts).
//
// These rows hold names, email addresses and whatever people wrote, so they
// shouldn't be kept for ever. Deletion is permanent.

const DAY_MS = 86_400_000;

/** Submissions quarantined for what they said. */
export const SPAM_RETENTION_DAYS = 90;

/** Everything else. That includes submissions held only for a missing captcha
 *  token, the rate limit or a repeat: of the 93 such rows older than 90 days on
 *  2026-12-31, about 15 were real enquiries. It also includes rows from before
 *  spam scoring existed, whose spam_score is NULL. */
export const ENQUIRY_RETENTION_DAYS = 730;

interface RetentionEnv {
  DB?: D1Database;
}

export async function deleteExpiredEnquiries(now = Date.now()): Promise<{ spam: number; enquiries: number }> {
  const db = (env as unknown as RetentionEnv).DB;
  if (!db) {
    console.warn("retention: no DB binding, nothing to delete");
    return { spam: 0, enquiries: 0 };
  }
  await ensureContactSchema(db);

  // spam_reasons looks like "turnstile-failed+4, duplicate+3". Blank out the
  // signals that say nothing about the content; if a name is still left, the
  // content was judged too.
  const signals = [...INFRASTRUCTURE_SIGNALS];
  const contentSignals = signals.reduce((sql) => `replace(${sql}, ?, '')`, "spam_reasons");

  const [spam, enquiries] = await db.batch([
    db
      .prepare(
        `DELETE FROM contact_enquiry
          WHERE spam_score >= ? AND ts < ? AND ${contentSignals} GLOB '*[a-z]*'`,
      )
      .bind(SPAM_THRESHOLD, now - SPAM_RETENTION_DAYS * DAY_MS, ...signals),
    db
      .prepare(`DELETE FROM contact_enquiry WHERE ts < ?`)
      .bind(now - ENQUIRY_RETENTION_DAYS * DAY_MS),
  ]);
  const deleted = { spam: spam.meta.changes, enquiries: enquiries.meta.changes };
  console.log(`retention: deleted ${deleted.spam} old spam and ${deleted.enquiries} old enquiries`);
  return deleted;
}
