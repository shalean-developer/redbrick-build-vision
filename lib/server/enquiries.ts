import "server-only";
import { randomInt } from "node:crypto";
import { enquiryText, type Enquiry } from "@/lib/enquiry";
import { now, one, run, transaction } from "./db";
import { notifyAddress, sendEmail, signature } from "./email";
import { save, remove, sniff } from "./files";

const alphabet = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
const reference = () => `TE-${Array.from({ length: 6 }, () => alphabet[randomInt(alphabet.length)]).join("")}`;

export async function storeEnquiry(e: Enquiry, files: { name: string; bytes: Uint8Array }[]) {
  const stored: { stored: string; name: string; mime: string; size: number }[] = [];
  try {
    for (const f of files) {
      const type = sniff(f.bytes)!;
      stored.push({ stored: await save(f.bytes, type.ext), name: f.name.replace(/[^\p{L}\p{N}._ -]/gu, "_").slice(-120), mime: type.mime, size: f.bytes.length });
    }
    return transaction(() => {
      const at = now();
      // A form is not proof of identity, so an existing customer record is linked but never overwritten.
      run("INSERT INTO customers (name, email, phone, created_at, updated_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT(email) DO UPDATE SET updated_at = excluded.updated_at", e.name, e.email, e.phone, at, at);
      const customer = one<{ id: number }>("SELECT id FROM customers WHERE email = ?", e.email)!.id;
      const ref = reference();
      const id = Number(run(
        "INSERT INTO enquiries (reference, customer_id, kind, name, email, phone, service, location, budget, message, created_at, updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)",
        ref, customer, e.kind, e.name, e.email, e.phone, e.service, e.location, e.budget, e.message, at, at,
      ).lastInsertRowid);
      for (const f of stored) run("INSERT INTO enquiry_files (enquiry_id, stored_name, original_name, mime, size) VALUES (?,?,?,?,?)", id, f.stored, f.name, f.mime, f.size);
      return { id, ref };
    });
  } catch (error) {
    await remove(stored.map((f) => f.stored));
    throw error;
  }
}

/** Tells the team, then sends the customer a receipt. The receipt repeats nothing the visitor typed. */
export async function notifyEnquiry(e: Enquiry, ref: string | undefined, fileCount: number) {
  const label = e.kind === "career" ? "job application" : "quote request";
  const told = await sendEmail(
    notifyAddress(), `New ${label}${ref ? ` ${ref}` : ""} from ${e.name}`,
    `New ${label} from the website${ref ? ` (${ref})` : ""}\n\n${enquiryText(e)}\n\n${fileCount ? `${fileCount} file(s) attached in the dashboard.\n` : ""}${ref ? "Sign in at https://teamedlick.co.za/admin to follow it up." : ""}`,
    e.email,
  );
  if (told && ref) await sendEmail(
    e.email, `We have received your ${label} (${ref})`,
    `Hello,\n\nThank you for contacting ${signature.split("\n")[0]}. We have received your ${label} and will reply to you directly. Your reference is ${ref}.\n\nThis is a receipt, not a quotation or a confirmed booking. If you did not send this request, you can ignore this email.\n\n${signature}`,
    notifyAddress(),
  );
  return told;
}
