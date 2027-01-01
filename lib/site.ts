/** Business identity. It must match the Google Business Profile: see docs/local-citation-register.md. */
export const siteOrigin = "https://teamedlick.co.za";
export const siteName = "Team Edlick Construction";
export const legalName = "Team Edlick PVT Ltd";
export const slogan = "Building homes to envy";
/** Confirmed by the owner in December 2026. If the business registers, quotations need a VAT line first. */
export const vatNote = "Team Edlick is not registered for VAT, so no VAT is charged.";

export const businessAddress = {
  streetAddress: "17 Postma St",
  addressLocality: "Bellville",
  addressRegion: "Western Cape",
  postalCode: "7530",
  addressCountry: "ZA",
  displayLines: ["17 Postma St", "Bellville, Cape Town, 7530", "Western Cape, South Africa"],
} as const;
/** From the Google Business Profile, December 2026. Change both together. */
export const openingHours = [
  { label: "Mon to Thu", text: "8:00 to 17:00", days: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "08:00", closes: "17:00" },
  { label: "Friday", text: "8:00 to 18:00", days: ["Friday"], opens: "08:00", closes: "18:00" },
  { label: "Saturday", text: "8:00 to 17:00", days: ["Saturday"], opens: "08:00", closes: "17:00" },
  { label: "Sunday", text: "Closed", days: [], opens: "", closes: "" },
];
const placeId = "ChIJO_q6gexRzB0RlEkX2J1moA8";
export const mapUrl = `https://www.google.com/maps/search/?api=1&query=Team%20Edlick%20PVT%20Ltd%2C%2017%20Postma%20St%2C%20Bellville&query_place_id=${placeId}`;
/** Reviews live on Google. Link to them rather than copying ratings or quotes, which go out of date. */
export const reviewsUrl = `https://search.google.com/local/reviews?placeid=${placeId}`;
export const writeReviewUrl = `https://search.google.com/local/writereview?placeid=${placeId}`;

export const primaryBusinessPhone = "+27685943091";
export const primaryPhoneDisplay = "068 594 3091";
/** For direct contact only. Do not use it in structured data or directories. */
export const secondaryBusinessPhone = "+27827587466";
export const secondaryPhoneDisplay = "082 758 7466";

export const defaultDescription =
  "Construction, renovations, tiling, waterproofing, paving, painting, decking and plumbing in Cape Town, from Team Edlick Construction in Bellville.";
export const defaultOgImagePath = "/brand/og-image.jpg";

export const whatsappUrl = (about = "a project") =>
  `https://wa.me/${primaryBusinessPhone.slice(1)}?text=${encodeURIComponent(`Hi Team Edlick, I'd like a quote for ${about}.`)}`;

/** The static preview has no server: forms hand over to WhatsApp and it is kept out of search engines. */
export const isPreview = process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1";
/** Prefix for files in `public`. Imported images and `Link` handle this themselves. */
export const publicPath = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
