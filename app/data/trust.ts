import { CARD_PAYMENTS_ID } from "@/data/features";
import { DPA_PATH } from "@/data/legal";

// Content for /trust and the matching section of /llms.txt.
//
// Every statement comes from the policies in app/components/policy/ or from
// the retention guide in the docs, and each topic links to its sources. Where the two
// differ, the policy wins. Keep this file in step when a policy changes.

export interface TrustLink {
  label: string;
  href: string;
}

export interface TrustTopic {
  id: string;
  title: string;
  table?: [string, string][];
  points: string[];
  sources: TrustLink[];
  more?: TrustLink;
}

export const SUPPORT_EMAIL = "support@channex.io";
export const STATUS_URL = "https://status.channex.io/";
export const RETENTION_DOCS_URL = "https://docs.channex.io/guides/channex-retention-periods";

const terms = (number: string, id: string): TrustLink => ({ label: `Customer Agreement ${number}`, href: `/terms#${id}` });
const security = (id: string, label: string): TrustLink => ({ label: `Security Policy: ${label}`, href: `/security#${id}` });

export const trustTitle = "Trust and reliability";
export const trustDescription =
  "A plain summary of Channex uptime, EU hosting, encryption, data retention, incident handling, the Data Protection Addendum and subprocessors.";
export const trustIntro =
  "How Channex keeps the platform running and looks after your data, with links to the policies behind each topic.";
export const trustPrecedence =
  "This page is a summary. The full terms are in the Customer Agreement and our policies.";

export const trustTopics: TrustTopic[] = [
  {
    id: "uptime",
    title: "Uptime",
    points: [
      "We commit to at least 99.5% uptime, measured monthly.",
      "If we miss that in any month, you can end the agreement immediately with written notice, and we refund fees prepaid for the rest of your term.",
      "We schedule maintenance outside 06:00 to 18:00 GMT. Scheduled maintenance, force majeure and problems with your own systems or connected channels are excluded.",
    ],
    sources: [terms("9", "service-availability")],
    more: { label: "Check current status", href: STATUS_URL },
  },
  {
    id: "hosting",
    title: "Where data is hosted",
    points: [
      "We host the platform and its databases in the European Union, on Amazon Web Services and DigitalOcean.",
      "Your availability, rate and booking data, including guest details, is stored in the EU.",
      "Some supporting services may process limited data outside the EU. Any transfer of personal data outside the UK or EEA follows data protection law, for example under standard contractual clauses.",
    ],
    sources: [security("hosting", "Hosting"), terms("21.8", "clause-21-8")],
  },
  {
    id: "encryption",
    title: "Encryption",
    points: [
      "We encrypt data in transit with TLS, between you and Channex and between Channex and connected channels.",
      "Data at rest is encrypted using our hosting providers' encryption.",
      "User credentials are stored as salted hashes.",
    ],
    sources: [security("encryption", "Encryption"), security("stored-data", "Stored data")],
  },
  {
    id: "card-handling",
    title: "Card handling",
    points: [
      "Card processing is carried out by PCI DSS compliant service providers.",
      "You and Channex are each responsible for PCI DSS compliance in your own environment.",
    ],
    sources: [terms("7.3", "clause-7-3")],
    more: { label: "See how guest cards are handled", href: `/features#${CARD_PAYMENTS_ID}` },
  },
  {
    id: "retention",
    title: "Data retention",
    table: [
      ["Availability, rates and restrictions", "Past dates removed daily"],
      ["Credit card details", "Deleted 7 days after departure"],
      ["Bookings", "Deleted 6 months after departure"],
    ],
    points: [
      "We keep property and channel logs for 3 months and webhook logs for 7 days.",
      "You can export your data during your subscription and for 30 days after it ends.",
      "Data held in backups is deleted on the normal backup rotation cycle.",
    ],
    sources: [
      security("data-retention", "Data retention"),
      { label: "Docs: Retention periods", href: RETENTION_DOCS_URL },
      terms("13.7", "clause-13-7"),
    ],
  },
  {
    id: "incidents",
    title: "Incident handling",
    points: [
      "We tell you without undue delay if a personal data breach affects your data, and share what we know so you can meet your own obligations.",
      "We take steps to fix or limit the breach and keep you updated on major developments.",
      `Report security vulnerabilities to ${SUPPORT_EMAIL}. We acknowledge each report and keep you informed while we investigate.`,
    ],
    sources: [terms("21.11", "clause-21-11"), security("reporting-a-vulnerability", "Reporting a vulnerability")],
  },
  {
    id: "access-control",
    title: "Access control",
    points: [
      "Only a restricted group of operations staff can reach production systems, using named logins with multi-factor authentication.",
      "Staff get only the access their role needs. We review it periodically and log privileged actions.",
      "Our database servers can't be reached from the internet.",
    ],
    sources: [security("authorised-access", "Authorised access"), security("firewalls", "Firewalls")],
  },
  {
    id: "data-protection",
    title: "Data Protection Addendum",
    points: [
      "Our Data Protection Addendum is built into the Customer Agreement.",
      "You control the personal data you send us, and we process it only on your instructions.",
      "We help you answer requests from people about their data, and you can audit our compliance once a year.",
    ],
    sources: [{ label: "Customer Agreement 21", href: DPA_PATH }],
  },
  {
    id: "subprocessors",
    title: "Subprocessors",
    points: [
      "We use subprocessors for services such as hosting, email delivery, payments and customer support, under data protection terms at least as strict as ours.",
      "We give you at least 30 days' notice before adding or replacing one, and you can object on data protection grounds.",
      `Email ${SUPPORT_EMAIL} for the current list.`,
    ],
    sources: [
      terms("21.7", "clause-21-7"),
      { label: "Privacy Policy: Sharing", href: "/privacy#sharing" },
    ],
  },
  {
    id: "certification",
    title: "Certification",
    points: [
      "Channex is not ISO 27001 or PCI DSS certified.",
      "Our controls are designed in line with ISO 27001, and our card handling with PCI DSS. Our infrastructure and payment providers hold their own certifications.",
    ],
    sources: [security("standards-and-compliance", "Standards and compliance")],
  },
];

export const questionnaire = {
  text: `Email ${SUPPORT_EMAIL} for a completed security questionnaire, provider audit reports or our subprocessor list.`,
  source: security("summary", "In summary"),
};
