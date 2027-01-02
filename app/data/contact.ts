// Qualifying questions on the contact form. Shared by the form and the server,
// which accepts only the values listed here.
//
// Keep `value`s stable: a page that was open before a deploy still posts the
// old ones.

export const ENQUIRY_TYPES = [
  { value: "vendor", label: "PMS or software vendor", asksProperties: true },
  { value: "hotel-group", label: "Hotel group with in-house software", asksProperties: true },
  { value: "owner", label: "Individual hotel or property owner", asksProperties: false },
  { value: "ota", label: "OTA or booking channel", asksProperties: false },
  { value: "customer", label: "Existing customer needing support", asksProperties: false },
  { value: "other", label: "Other", asksProperties: false },
] as const;

export const PROPERTY_RANGES = [
  { value: "1-10", label: "1–10" },
  { value: "11-50", label: "11–50" },
  { value: "51-200", label: "51–200" },
  { value: "201-500", label: "201–500" },
  { value: "501-2000", label: "501–2,000" },
  { value: "2000+", label: "More than 2,000" },
] as const;

export type EnquiryType = (typeof ENQUIRY_TYPES)[number]["value"];
export type PropertyRange = (typeof PROPERTY_RANGES)[number]["value"];

export const findEnquiryType = (value: string | undefined) =>
  ENQUIRY_TYPES.find((type) => type.value === value);

export const findPropertyRange = (value: string | undefined) =>
  PROPERTY_RANGES.find((range) => range.value === value);
