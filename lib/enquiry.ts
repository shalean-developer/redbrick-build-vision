import { services } from "./services";

/** Shared by the browser form and the server, so both apply the same rules. */
export const budgets = ["Under R25 000", "R25 000 to R100 000", "R100 000 to R500 000", "Over R500 000", "Not sure yet"];
export const serviceOptions = [...services.map((s) => s.name), "Several services", "Not sure yet"];
export const acceptedFiles = "image/jpeg,image/png,image/webp,application/pdf";

export type Enquiry = {
  kind: "quote" | "career";
  name: string; email: string; phone: string; service: string; location: string; budget: string; message: string;
};
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

const line = (v: unknown, max: number) =>
  (typeof v === "string" ? v : "").replace(/\p{Cc}+/gu, " ").replace(/ {2,}/g, " ").trim().slice(0, max);
const block = (v: unknown, max: number) =>
  (typeof v === "string" ? v : "").replace(/\r\n?/g, "\n").replace(/[^\P{Cc}\n\t]/gu, "").trim().slice(0, max);

export function readEnquiry(get: (key: string) => unknown): Enquiry {
  return {
    kind: get("kind") === "career" ? "career" : "quote",
    name: line(get("name"), 120), email: line(get("email"), 254).toLowerCase(), phone: line(get("phone"), 30),
    service: line(get("service"), 80), location: line(get("location"), 160), budget: line(get("budget"), 60),
    message: block(get("message"), 5000),
  };
}

export function checkEnquiry(e: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (e.name.length < 2) errors.name = "Enter your name.";
  if (!/^[^\s@<>,;:"()]+@[^\s@<>,;:"()]+\.[^\s@<>,;:"()]{2,}$/.test(e.email)) errors.email = "Enter an email address, such as name@example.com.";
  const digits = e.phone.replace(/[\s().-]/g, "");
  if (!/^(0\d{9}|\+?[1-9]\d{8,14})$/.test(digits)) errors.phone = "Enter a full phone number, such as 082 123 4567.";
  if (e.message.length < 10) errors.message = e.kind === "career" ? "Tell us a little about your experience." : "Describe the work in a sentence or two.";
  if (e.kind === "quote") {
    if (!serviceOptions.includes(e.service)) errors.service = "Choose a service, or \u201cNot sure yet\u201d.";
    if (e.location.length < 2) errors.location = "Enter the suburb or address of the property.";
    if (e.budget && !budgets.includes(e.budget)) errors.budget = "Choose a budget from the list, or leave it empty.";
  }
  return errors;
}

export const enquiryText = (e: Enquiry) =>
  [
    `Name: ${e.name}`, `Phone: ${e.phone}`, `Email: ${e.email}`,
    e.service ? [`${e.kind === "career" ? "Trade or role" : "Service"}: ${e.service}`] : [],
    e.location ? [`Location: ${e.location}`] : [], e.budget ? [`Budget: ${e.budget}`] : [], "", e.message,
  ].flat().join("\n");
