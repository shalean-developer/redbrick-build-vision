import { NextResponse } from "next/server";
import { checkEnquiry, readEnquiry } from "@/lib/enquiry";
import { run } from "@/lib/server/db";
import { notifyEnquiry, storeEnquiry } from "@/lib/server/enquiries";
import { maxFileBytes, maxFiles, sniff } from "@/lib/server/files";
import { allow, clientAddress } from "@/lib/server/rate-limit";
import { primaryPhoneDisplay } from "@/lib/site";

export const runtime = "nodejs";
const fail = (status: number, error: string, fields?: object) => NextResponse.json({ error, fields }, { status });

export async function POST(request: Request) {
  // Browsers always send Origin on a cross-site POST, so another website cannot submit this form.
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && URL.canParse(origin) && new URL(origin).host !== host) return fail(403, "This form can only be sent from our website.");
  if (origin && !URL.canParse(origin)) return fail(403, "This form can only be sent from our website.");
  const length = Number(request.headers.get("content-length"));
  if (!length) return fail(411, "Invalid request.");
  if (length > maxFiles * maxFileBytes + 100_000) return fail(413, "The files are too large. Send up to 5 files of 8 MB each.");

  let limited = false;
  try { limited = !allow(`contact:${clientAddress(request.headers)}`, 8, 60); } catch { /* storage unavailable: handled below */ }
  if (limited) return fail(429, `You have sent several requests. Please wait an hour, or call ${primaryPhoneDisplay}.`);

  let form: FormData;
  try { form = await request.formData(); } catch { return fail(400, "Invalid request."); }

  // A hidden field that people never see. Bots that fill it get an ordinary answer and nothing is stored.
  if (form.get("company_website")) return NextResponse.json({ ok: true, reference: "" });

  const enquiry = readEnquiry((key) => form.get(key));
  const errors = checkEnquiry(enquiry);
  if (Object.keys(errors).length) return fail(400, "Please check the marked fields.", errors);

  const uploads = form.getAll("files").filter((f): f is File => typeof f !== "string" && f.size > 0);
  if (uploads.length > maxFiles) return fail(400, `Send up to ${maxFiles} files.`);
  const files: { name: string; bytes: Uint8Array }[] = [];
  for (const f of uploads) {
    if (f.size > maxFileBytes) return fail(413, "Each file can be up to 8 MB.");
    const bytes = new Uint8Array(await f.arrayBuffer());
    if (!sniff(bytes)) return fail(415, "Send photos (JPG, PNG or WebP) or PDF files only.");
    files.push({ name: f.name, bytes });
  }

  let stored: { id: number; ref: string } | undefined;
  try { stored = await storeEnquiry(enquiry, files); }
  catch (error) { console.error("Enquiry could not be stored:", error instanceof Error ? error.message : "unknown error"); }

  // Never tell a customer their request arrived unless it was saved or the team was emailed.
  // Files exist only in storage, so without storage a request with files has not arrived in full.
  if (!stored && files.length) return fail(503, `We could not save your files. Please send them on WhatsApp or call ${primaryPhoneDisplay}.`);
  const told = await notifyEnquiry(enquiry, stored?.ref, files.length);
  if (!stored && !told) return fail(503, `We could not receive your request. Please call ${primaryPhoneDisplay} or use WhatsApp.`);
  if (stored && told) run("UPDATE enquiries SET notified = 1 WHERE id = ?", stored.id);
  return NextResponse.json({ ok: true, reference: stored?.ref ?? "" });
}
