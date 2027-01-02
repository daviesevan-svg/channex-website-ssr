import { CARD_PAYMENTS_ID } from "@/data/features";
import { DPA_PATH } from "@/data/legal";

// Content for /trust and the matching section of /llms.txt.
//
// Every statement comes from the policies in app/components/policy/ or from
// the retention guide in the docs, and links to that source. Where the two
// differ, the policy wins. Keep this file in step when a policy changes.

export interface TrustLink {
  label: string;
  href: string;
}

export interface TrustPoint {
  text: string;
  sources: TrustLink[];
}

export interface TrustTopic {
  id: string;
  title: string;
  points: TrustPoint[];
  table?: { caption: string; rows: [string, string][]; source: TrustLink };
  more?: TrustLink;
}

export const SUPPORT_EMAIL = "support@channex.io";
export const STATUS_URL = "https://status.channex.io/";
export const RETENTION_DOCS_URL = "https://docs.channex.io/guides/channex-retention-periods";

const clause = (number: string): TrustLink => ({
  label: `Customer Agreement ${number}`,
  href: `/terms#clause-${number.replace(".", "-")}`,
});
const security = (id: string, label: string): TrustLink => ({ label: `Security Policy: ${label}`, href: `/security#${id}` });
const privacy = (id: string, label: string): TrustLink => ({ label: `Privacy Policy: ${label}`, href: `/privacy#${id}` });
const docs: TrustLink = { label: "Docs: Channex retention periods", href: RETENTION_DOCS_URL };

const hosting = security("hosting", "Where your data is hosted");
const standards = security("standards-and-compliance", "Standards and compliance");
const retention = security("data-retention", "Data retention");
const summary = security("summary", "In summary");

export const trustTitle = "Trust and reliability";
export const trustDescription =
  "A plain summary of Channex uptime, EU hosting, encryption, data retention, incident handling, the Data Protection Addendum and subprocessors.";
export const trustIntro =
  "A short summary of how Channex runs the platform and looks after your data. Each point links to the policy or documentation it comes from.";
export const trustPrecedence =
  "This page is only a summary. If anything here differs from the Customer Agreement or our policies, those documents apply.";

export const certification: TrustPoint = {
  text: "Channex is not ISO 27001 or PCI DSS certified. Our controls are designed in line with those standards, and our infrastructure and payment providers hold their own certifications. You can ask us for their current status.",
  sources: [standards],
};

export const trustTopics: TrustTopic[] = [
  {
    id: "uptime",
    title: "Uptime",
    points: [
      { text: "We commit to at least 99.5% uptime, measured monthly. That allows about 3 hours 39 minutes of downtime a month.", sources: [clause("9.2")] },
      { text: "If we miss that in any month, you can end the agreement immediately with written notice, and we refund fees you've prepaid for the rest of your term.", sources: [clause("9.4")] },
      { text: "The commitment excludes scheduled maintenance, force majeure, and problems caused by your own systems or by a channel or service you've connected. We don't schedule maintenance between 06:00 and 18:00 GMT.", sources: [clause("9.3")] },
    ],
    more: { label: "Check current status at status.channex.io", href: STATUS_URL },
  },
  {
    id: "hosting",
    title: "Where data is hosted",
    points: [
      { text: "The platform and its databases run in the European Union on Amazon Web Services and DigitalOcean. Availability, rate and booking data, including guest personal data, is stored in the EU.", sources: [hosting] },
      { text: "Some supporting services may process limited data outside the EU. Restricted transfers of personal data rely on an adequacy decision, the UK International Data Transfer Agreement or Addendum, or the EU standard contractual clauses.", sources: [hosting, clause("21.8")] },
    ],
  },
  {
    id: "encryption",
    title: "Encryption",
    points: [
      { text: "Data is encrypted with TLS in transit, both between you and Channex and between Channex and connected channels. Data at rest is encrypted using our hosting providers' encryption.", sources: [security("encryption", "Encryption")] },
      { text: "User credentials are stored as salted hashes.", sources: [security("stored-data", "What data do we store?")] },
    ],
  },
  {
    id: "card-handling",
    title: "Card handling",
    points: [
      { text: "Card processing is carried out by PCI DSS compliant service providers. You and Channex are each responsible for PCI DSS compliance in your own environment.", sources: [clause("7.3")] },
    ],
    more: { label: "See the options for handling guest cards", href: `/features#${CARD_PAYMENTS_ID}` },
  },
  {
    id: "retention",
    title: "Data retention",
    table: {
      caption: "While your account is open",
      rows: [
        ["Availability, rates and restrictions", "Past dates removed daily"],
        ["Credit card details", "Deleted 7 days after departure"],
        ["Bookings", "Deleted 6 months after departure"],
      ],
      source: retention,
    },
    points: [
      { text: "Property and channel logs are kept for 3 months, webhook logs for 7 days and the live feed for 1 month. A channel is removed after 1 month disabled, and a property after 90 days without a channel.", sources: [docs] },
      { text: "After an account is cancelled, its data is deleted within 30 days, or sooner if you ask. We keep the minimum the law requires, such as invoices for seven years.", sources: [retention] },
      { text: "You can export your data during your subscription and for 30 days after it ends.", sources: [clause("13.7")] },
      { text: "Our Privacy Policy separately says we keep account and contact information about you, as our customer, for six years after your account closes.", sources: [privacy("retention", "How long we keep information")] },
    ],
  },
  {
    id: "backups",
    title: "Backups",
    points: [
      { text: "Data in backups is deleted on the normal backup rotation cycle. It isn't restored into production after an account is deleted.", sources: [retention] },
      { text: "Personal data left in backups after termination is isolated and protected from further processing until it's deleted.", sources: [clause("21.13")] },
      { text: `Our policies don't give a backup frequency or say how long backups are kept. Email ${SUPPORT_EMAIL} if you need more detail.`, sources: [summary] },
    ],
  },
  {
    id: "incidents",
    title: "Incident handling",
    points: [
      { text: "We use commercially reasonable efforts to fix any error or interruption as soon as possible.", sources: [clause("9.1")] },
      { text: "If a personal data breach affects your data, we tell you without undue delay, share the information we reasonably have, take reasonable steps to remedy or limit it, and keep you informed of material developments.", sources: [clause("21.11")] },
      { text: "In urgent cases, such as a compromised account, we may suspend access immediately and tell you promptly afterwards.", sources: [clause("12.2")] },
      { text: `Report security vulnerabilities to ${SUPPORT_EMAIL}. We acknowledge reports and keep you informed while we investigate.`, sources: [security("reporting-a-vulnerability", "Reporting a vulnerability")] },
    ],
  },
  {
    id: "access-control",
    title: "Access control",
    points: [
      { text: "Only a restricted set of Channex operations staff can access production systems. They use named credentials with multi-factor authentication, get the least privilege they need, and have their access reviewed periodically and removed promptly when they change role or leave. Privileged actions are logged.", sources: [security("authorised-access", "Authorised access")] },
      { text: "Staff who may handle sensitive customer data get regular security and data protection training.", sources: [security("training", "Training")] },
      { text: "Your own access is through our interface, APIs and dedicated tools, each requiring authentication. User credentials are for one named person and must not be shared.", sources: [security("no-root-access", "No root access"), clause("3.2")] },
      { text: "Database servers aren't reachable from the internet.", sources: [security("firewalls", "Firewalls")] },
    ],
  },
  {
    id: "data-protection",
    title: "Data Protection Addendum",
    points: [
      { text: "The Data Protection Addendum is part of the Customer Agreement, in section 21.", sources: [{ label: "Customer Agreement 21", href: DPA_PATH }, clause("1.1")] },
      { text: "For personal data in what you send us, you're the controller and we're your processor. We process it only on your documented instructions.", sources: [clause("21.2")] },
      { text: "We help you respond to data subject requests, and pass on any that reach us directly.", sources: [clause("21.9")] },
      { text: "You can audit our compliance once in any 12 months with at least 30 days' notice, or more often if a breach or a regulator requires it. We may offer a current third-party audit report or certification instead where one answers your question.", sources: [clause("21.12")] },
    ],
  },
  {
    id: "subprocessors",
    title: "Subprocessors",
    points: [
      { text: `The current list of subprocessors is available on request from ${SUPPORT_EMAIL}.`, sources: [clause("21.7")] },
      { text: "We use third parties for hosting, infrastructure, backup and storage, email delivery, payment processing and customer support.", sources: [privacy("sharing", "Who we share information with")] },
      { text: "We give at least 30 days' notice before adding or replacing a subprocessor. If you object on reasonable data protection grounds, we won't make the change. If that isn't reasonably possible, you can end the affected services without penalty and get a refund of prepaid fees. Where standard contractual clauses apply between us, their rules on subprocessors take over.", sources: [clause("21.7")] },
    ],
  },
];

export const questionnaire: TrustPoint = {
  text: `Email ${SUPPORT_EMAIL} to request a completed security questionnaire, provider audit reports or the subprocessor list.`,
  sources: [summary],
};
