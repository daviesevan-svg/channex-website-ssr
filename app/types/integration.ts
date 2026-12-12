export type Integration = {
  id: string;
  name: string;
  /** Former or alternate names retained for directory search. */
  aliases?: string[];
  /** Booking channels (OTA) only: shown on the listing card and detail page.
   *  PMS and tech partner records keep just what their listing tile shows:
   *  id, name, aliases, icon and categories (plus slug when an old URL used
   *  one that differs from the id, so it still 301s to /integrations). */
  description?: string;
  /** Logo path; absent means the tile shows the name's initials. */
  icon?: string;
  categories: string[];
  slug?: string;
  longDescription?: string;
  features?: string[];
  useCases?: string[];
  apiCapabilities?: string[];
  setupSteps?: string[];
  website?: string;
  documentation?: string;
  screenshots?: string[];
  videoUrl?: string;
  supportedLanguages?: string[];
  supportEmail?: string;
  setupGuideUrl?: string;
  privacyPolicyUrl?: string;
  pricing?: {
    model: string;
    details: string;
    features: string[];
  };
  integrationFeatures?: {
    dataSync: string[];
    realTime: boolean;
    webhooks: boolean;
    bulkOperations: boolean;
    customFields: boolean;
  };
};

export const categories = [
  "OTA",
  "Distribution",
  "Global",
  "B2B",
  "Vacation Rentals",
  "Outdoor",
  "Asia",
  "Europe",
  "Australia",
  "Asia Pacific",
  "Americas",
  "Latin America",
  "Middle East",
  "Africa",
  "RMS",
  "IBE",
  "PMS",
  "Payment Gateway"
];
