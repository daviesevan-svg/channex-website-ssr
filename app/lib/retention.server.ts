import { env } from "cloudflare:workers";
import { ensureContactSchema } from "@/lib/contact.server";
import { SPAM_THRESHOLD } from "@/lib/spam.server";

// Deletes contact-form submissions once we no longer need them. Runs from the
// same daily cron as the quarantine digest (see workers/app.ts).
//
// These rows hold names, email addresses and whatever people wrote, so they
// shouldn't be kept for ever. Deletion is permanent.

const DAY_MS = 86_400_000;

/** Quarantined submissions. The daily digest lists the ones that might be real,
 *  so there has been plenty of time to rescue one by then. */
export const SPAM_RETENTION_DAYS = 90;

/** Everything else, including rows from before spam scoring existed, whose
 *  spam_score is NULL. */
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

  const [spam, enquiries] = await db.batch([
    db
      .prepare(`DELETE FROM contact_enquiry WHERE spam_score >= ? AND ts < ?`)
      .bind(SPAM_THRESHOLD, now - SPAM_RETENTION_DAYS * DAY_MS),
    db
      .prepare(`DELETE FROM contact_enquiry WHERE ts < ?`)
      .bind(now - ENQUIRY_RETENTION_DAYS * DAY_MS),
  ]);
  const deleted = { spam: spam.meta.changes, enquiries: enquiries.meta.changes };
  console.log(`retention: deleted ${deleted.spam} old spam and ${deleted.enquiries} old enquiries`);
  return deleted;
}
