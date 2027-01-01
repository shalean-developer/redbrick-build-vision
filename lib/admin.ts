export const statuses = { new: "New", contacted: "Contacted", quoted: "Quoted", won: "Won", lost: "Lost", spam: "Spam" } as const;
export type Status = keyof typeof statuses;
export const quoteStatuses = { draft: "Draft", sent: "Sent", accepted: "Accepted", declined: "Declined" } as const;
export type QuoteStatus = keyof typeof quoteStatuses;

export type EnquiryRow = {
  id: number; reference: string; customer_id: number; kind: "quote" | "career"; name: string; email: string; phone: string; service: string;
  location: string; budget: string; message: string; status: Status; notified: number; created_at: string; updated_at: string;
};
export type QuotationRow = { id: number; number: string; enquiry_id: number; title: string; items: string; notes: string; valid_until: string; status: QuoteStatus; created_at: string };
export type ProjectRow = { id: number; slug: string; title: string; service: string; location: string; stage: string; description: string; scope: string; completed_on: string; verified: number; published: number };

export const when = (iso: string) => new Date(iso).toLocaleString("en-ZA", { timeZone: "Africa/Johannesburg", dateStyle: "medium", timeStyle: "short" });
export const day = (iso: string) => (iso ? new Date(iso).toLocaleDateString("en-ZA", { timeZone: "Africa/Johannesburg", dateStyle: "long" }) : "");
/** South African local numbers become international, as wa.me needs. */
export const whatsappNumber = (phone: string) => phone.replace(/\D/g, "").replace(/^0/, "27");

/** Spreadsheet programs run cells that start with these characters as formulas, so such cells are quoted. */
export const csvCell = (value: unknown) => {
  const text = String(value ?? "");
  return `"${(/^[=+\-@\t\r]/.test(text) ? `'${text}` : text).replace(/"/g, '""')}"`;
};
