// The four legal documents. The text itself lives in app/components/policy/.
// This list drives the policy navigation, the /policy index, the sitemap,
// /llms.txt and the forwarding of old /policy#... links.

export const DPA_ID = "data-protection-addendum";
export const DPA_PATH = `/terms#${DPA_ID}`;
export const TRUST_PATH = "/trust";
export const POLICY_INDEX_PATH = "/policy";

export type PolicyPath = "/terms" | "/privacy" | "/security" | "/acceptable-use";

export interface Policy {
  path: PolicyPath;
  /** Anchor this document had when all four shared /policy. */
  legacyAnchor: string;
  name: string;
  summary: string;
}

export const policies: Policy[] = [
  {
    path: "/terms",
    legacyAnchor: "terms",
    name: "Customer Agreement",
    summary: "The terms for using Channex, covering fees, availability, termination, liability and data protection.",
  },
  {
    path: "/privacy",
    legacyAnchor: "privacy",
    name: "Privacy Policy",
    summary: "What personal information we collect, how we use it and the rights you have.",
  },
  {
    path: "/security",
    legacyAnchor: "security",
    name: "Security Policy",
    summary: "Where data is hosted, how we protect it and how long we keep it.",
  },
  {
    path: "/acceptable-use",
    legacyAnchor: "acceptable",
    name: "Acceptable Use Policy",
    summary: "What you may not do with the Channex platform and APIs, and how we enforce it.",
  },
];

/** Old /policy#anchor values and the page each one now lives on. */
export const legacyPolicyAnchors: Record<string, string> = {
  ...Object.fromEntries(policies.map(({ legacyAnchor, path }) => [legacyAnchor, path])),
  "google-user-data": "/privacy#google-user-data",
  "acceptable-use": "/acceptable-use",
  "terms-of-service": "/terms",
  "privacy-policy": "/privacy",
  "security-policy": "/security",
  dpa: DPA_PATH,
  [DPA_ID]: DPA_PATH,
};
