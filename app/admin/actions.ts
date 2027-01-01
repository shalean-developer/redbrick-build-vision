"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import sharp from "sharp";
import { quoteStatuses, statuses, type EnquiryRow, type QuotationRow } from "@/lib/admin";
import { parseItems, quoteTotal, lineTotal, rand, type QuoteItem } from "@/lib/money";
import { hasContactDetails, ideas, maxPostLength, nextSlot, postButtons, postStatuses, starters, today, uploadedPhoto, type PostRow } from "@/lib/posts";
import { portfolio } from "@/lib/projects";
import { getService } from "@/lib/services";
import { siteName, vatNote } from "@/lib/site";
import { endSessions, login, logout, requireUser } from "@/lib/server/auth";
import { getProjects } from "@/lib/server/content";
import { all, audit, now, one, run, transaction } from "@/lib/server/db";
import { sendEmail, signature } from "@/lib/server/email";
import { maxFileBytes, read, remove, save, sniff } from "@/lib/server/files";
import { hashPassword, minPasswordLength, verifyPassword } from "@/lib/server/password.mjs";

export type State = { error?: string; ok?: string } | undefined;
const text = (f: FormData, key: string, max = 300) => String(f.get(key) ?? "").trim().slice(0, max);
const id = (f: FormData, key = "id") => { const n = Number(f.get(key)); if (!Number.isSafeInteger(n) || n < 1) throw new Error("Unknown record"); return n; };
const refreshSite = () => revalidatePath("/", "layout");
const emailShape = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

/* Sign in and out */
export async function signIn(_: State, f: FormData): Promise<State> {
  const error = await login(text(f, "email", 254), String(f.get("password") ?? "").slice(0, 200));
  if (error) return { error };
  redirect("/admin");
}
export async function signOut() { await logout(); redirect("/admin/login"); }

/* Enquiries */
export async function setStatus(f: FormData) {
  const user = await requireUser();
  const status = text(f, "status");
  if (!Object.hasOwn(statuses, status)) throw new Error("Unknown status");
  const n = id(f);
  run("UPDATE enquiries SET status = ?, updated_at = ? WHERE id = ?", status, now(), n);
  audit(user.email, "enquiry status", `${n}: ${status}`);
  revalidatePath("/admin", "layout");
}
export async function addNote(f: FormData) {
  const user = await requireUser();
  const body = text(f, "body", 4000);
  if (body) run("INSERT INTO enquiry_notes (enquiry_id, author, body, created_at) VALUES (?, ?, ?, ?)", id(f), user.name, body, now());
  revalidatePath("/admin", "layout");
}
/** Removes a person and everything linked to them, for privacy requests. */
export async function deleteCustomer(_: State, f: FormData): Promise<State> {
  const user = await requireUser("admin");
  const n = id(f);
  const customer = one<{ email: string }>("SELECT email FROM customers WHERE id = ?", n);
  if (!customer) return { error: "This customer no longer exists." };
  if (text(f, "confirm", 254).toLowerCase() !== customer.email.toLowerCase()) return { error: "Type the customer's email address exactly to confirm." };
  const files = all<{ stored_name: string }>("SELECT f.stored_name FROM enquiry_files f JOIN enquiries e ON e.id = f.enquiry_id WHERE e.customer_id = ?", n);
  run("DELETE FROM customers WHERE id = ?", n);
  await remove(files.map((x) => x.stored_name));
  audit(user.email, "customer deleted", `record ${n}`);
  revalidatePath("/admin", "layout");
  redirect("/admin/customers");
}

/* Quotations */
export async function saveQuotation(_: State, f: FormData): Promise<State> {
  const user = await requireUser();
  const title = text(f, "title", 160), notes = text(f, "notes", 4000), until = text(f, "valid_until", 10);
  if (!title) return { error: "Give the quotation a title." };
  if (until && !/^\d{4}-\d{2}-\d{2}$/.test(until)) return { error: "Choose a valid date." };
  let items: QuoteItem[];
  try { items = parseItems(text(f, "items", 20_000)); } catch (e) { return { error: (e as Error).message }; }
  if (!items.length) return { error: "Add at least one line." };
  if (f.get("id")) {
    const changed = run("UPDATE quotations SET title = ?, items = ?, notes = ?, valid_until = ?, updated_at = ? WHERE id = ? AND status = 'draft'", title, JSON.stringify(items), notes, until, now(), id(f)).changes;
    if (!changed) return { error: "Only a draft can be edited. Create a new quotation instead." };
    revalidatePath("/admin", "layout");
    return { ok: "Saved." };
  }
  const created = transaction(() => {
    const n = Number(run("INSERT INTO quotations (number, enquiry_id, title, items, notes, valid_until, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      `pending-${crypto.randomUUID()}`, id(f, "enquiry_id"), title, JSON.stringify(items), notes, until, now(), now()).lastInsertRowid);
    run("UPDATE quotations SET number = ? WHERE id = ?", `Q-${String(n).padStart(5, "0")}`, n);
    return n;
  });
  audit(user.email, "quotation created", String(created));
  redirect(`/admin/quotations/${created}`);
}
export async function setQuoteStatus(f: FormData) {
  const user = await requireUser();
  const status = text(f, "status");
  if (!Object.hasOwn(quoteStatuses, status)) throw new Error("Unknown status");
  applyQuoteStatus(id(f), status);
  audit(user.email, "quotation status", `${id(f)}: ${status}`);
  revalidatePath("/admin", "layout");
}
function applyQuoteStatus(n: number, status: string) {
  transaction(() => {
    run("UPDATE quotations SET status = ?, updated_at = ? WHERE id = ?", status, now(), n);
    const next = { sent: "quoted", accepted: "won" }[status];
    if (next) run("UPDATE enquiries SET status = ?, updated_at = ? WHERE id = (SELECT enquiry_id FROM quotations WHERE id = ?) AND status <> 'won'", next, now(), n);
  });
}
export async function emailQuotation(_: State, f: FormData): Promise<State> {
  const user = await requireUser();
  const q = one<QuotationRow>("SELECT * FROM quotations WHERE id = ?", id(f));
  const e = q && one<EnquiryRow>("SELECT * FROM enquiries WHERE id = ?", q.enquiry_id);
  if (!q || !e) return { error: "This quotation no longer exists." };
  const items = JSON.parse(q.items) as QuoteItem[];
  const body = [`Hello ${e.name},`, "", `Here is quotation ${q.number} from ${siteName} for ${q.title}.`, "",
    ...items.map((i) => `- ${i.description}: ${i.quantity} x ${rand(i.price)} = ${rand(lineTotal(i))}`), "", `Total: ${rand(quoteTotal(items))}`, vatNote,
    ...(q.valid_until ? [`Valid until: ${q.valid_until}`] : []), ...(q.notes ? ["", q.notes] : []), "", "Reply to this email or call us if you have questions or would like to go ahead.", "", signature].join("\n");
  if (!(await sendEmail(e.email, `Quotation ${q.number}: ${q.title}`, body, user.email))) return { error: "The email was not sent. Check the email settings, or print the quotation and send it yourself." };
  applyQuoteStatus(q.id, "sent");
  audit(user.email, "quotation emailed", q.number);
  revalidatePath("/admin", "layout");
  return { ok: `Sent to ${e.email}.` };
}

/* Projects */
const slugify = (v: string) => v.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);
export async function saveProject(_: State, f: FormData): Promise<State> {
  const user = await requireUser();
  const title = text(f, "title", 120), service = text(f, "service"), stage = text(f, "stage"), done = text(f, "completed_on", 10);
  if (title.length < 4 || !slugify(title)) return { error: "Give the project a title." };
  if (!getService(service)) return { error: "Choose a service." };
  if (!["", "in-progress", "completed"].includes(stage)) return { error: "Choose a status." };
  if (done && !/^\d{4}-\d{2}-\d{2}$/.test(done)) return { error: "Choose a valid date." };
  const verified = f.get("verified") ? 1 : 0, published = f.get("published") ? 1 : 0;
  if (published && !verified) return { error: "Confirm that this is our own work, and that the owner agrees, before publishing it." };
  const values = [title, service, text(f, "location", 120), stage, text(f, "description", 3000), text(f, "scope", 3000), done, verified, published, now()] as const;
  if (f.get("id")) {
    const n = id(f);
    if (published && !one("SELECT 1 AS x FROM project_images WHERE project_id = ?", n)) return { error: "Add at least one photo before publishing." };
    run("UPDATE projects SET title = ?, service = ?, location = ?, stage = ?, description = ?, scope = ?, completed_on = ?, verified = ?, published = ?, updated_at = ? WHERE id = ?", ...values, n);
    audit(user.email, "project saved", String(n));
    refreshSite();
    return { ok: published ? "Saved. The project is on the website." : "Saved." };
  }
  if (published) return { error: "Save the project first, add photos, then publish it." };
  const base = slugify(title);
  let slug = base;
  for (let i = 2; one("SELECT 1 AS x FROM projects WHERE slug = ?", slug); i++) slug = `${base}-${i}`;
  const n = Number(run("INSERT INTO projects (title, service, location, stage, description, scope, completed_on, verified, published, updated_at, slug, created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)", ...values, slug, now()).lastInsertRowid);
  audit(user.email, "project created", String(n));
  redirect(`/admin/projects/${n}`);
}
export async function addProjectImages(_: State, f: FormData): Promise<State> {
  const user = await requireUser();
  const n = id(f), alt = text(f, "alt", 200);
  if (!one("SELECT 1 AS x FROM projects WHERE id = ?", n)) return { error: "This project no longer exists." };
  if (alt.length < 5) return { error: "Describe what the photo shows. Screen readers and search engines use this." };
  const photos = f.getAll("photos").filter((x): x is File => typeof x !== "string" && x.size > 0);
  if (!photos.length || photos.length > 5) return { error: "Choose between 1 and 5 photos." };
  for (const photo of photos) {
    const bytes = new Uint8Array(await photo.arrayBuffer());
    if (photo.size > maxFileBytes || !sniff(bytes)?.mime.startsWith("image/")) return { error: `${photo.name}: use a JPG, PNG or WebP photo of up to 8 MB.` };
    // Re-encoding removes the location and phone details that cameras store in photos.
    let out: { data: Buffer; info: { width: number; height: number } };
    try { out = await sharp(bytes, { limitInputPixels: 60_000_000 }).rotate().resize(1920, 1920, { fit: "inside", withoutEnlargement: true }).webp({ quality: 80 }).toBuffer({ resolveWithObject: true }); }
    catch { return { error: `${photo.name} could not be read as a photo.` }; }
    const name = await save(out.data, "webp");
    run("INSERT INTO project_images (project_id, stored_name, alt, width, height, position) VALUES (?, ?, ?, ?, ?, (SELECT COALESCE(MAX(position), 0) + 1 FROM project_images WHERE project_id = ?))", n, name, alt, out.info.width, out.info.height, n);
  }
  audit(user.email, "project photos added", String(n));
  refreshSite();
  return { ok: "Photos added." };
}
export async function deleteProjectImage(f: FormData) {
  const user = await requireUser();
  const image = one<{ stored_name: string; project_id: number }>("SELECT stored_name, project_id FROM project_images WHERE id = ?", id(f));
  if (!image) return;
  transaction(() => {
    run("DELETE FROM project_images WHERE id = ?", id(f));
    run("UPDATE projects SET published = 0 WHERE id = ? AND NOT EXISTS (SELECT 1 FROM project_images WHERE project_id = projects.id)", image.project_id);
  });
  await remove([image.stored_name]);
  audit(user.email, "project photo deleted", String(image.project_id));
  refreshSite();
}
export async function deleteProject(f: FormData) {
  const user = await requireUser("admin");
  if (!f.get("sure")) return;
  const files = all<{ stored_name: string }>("SELECT stored_name FROM project_images WHERE project_id = ?", id(f));
  run("DELETE FROM projects WHERE id = ?", id(f));
  await remove(files.map((x) => x.stored_name));
  audit(user.email, "project deleted", String(id(f)));
  refreshSite();
  redirect("/admin/projects");
}

/* Testimonials */
export async function saveTestimonial(_: State, f: FormData): Promise<State> {
  const user = await requireUser();
  const quote = text(f, "quote", 1200), byline = text(f, "byline", 120), source = text(f, "source", 300);
  if (quote.length < 10 || !byline) return { error: "Enter the client's words and how to name them." };
  if (!source) return { error: "Say where this came from, such as a Google review link or a WhatsApp message and its date." };
  if (!f.get("permission")) return { error: "Only add a testimonial when the client has agreed that it may be published." };
  run("INSERT INTO testimonials (quote, byline, source, permission, published, created_at) VALUES (?, ?, ?, 1, 0, ?)", quote, byline, source, now());
  audit(user.email, "testimonial added", byline);
  revalidatePath("/admin/testimonials");
  return { ok: "Added. It is hidden until you publish it." };
}
export async function toggleTestimonial(f: FormData) {
  const user = await requireUser();
  run("UPDATE testimonials SET published = 1 - published WHERE id = ? AND permission = 1", id(f));
  audit(user.email, "testimonial shown or hidden", String(id(f)));
  refreshSite();
}
export async function deleteTestimonial(f: FormData) {
  const user = await requireUser();
  run("DELETE FROM testimonials WHERE id = ?", id(f));
  audit(user.email, "testimonial deleted", String(id(f)));
  refreshSite();
}

/* Posts for the Google Business Profile. Nothing is sent to Google: staff record what they did there. */
const refreshPosts = () => revalidatePath("/admin", "layout");
const getPost = (n: number) => one<PostRow>("SELECT * FROM google_posts WHERE id = ?", n);
/** Google takes JPG and PNG photos of 250 px or more, and re-encoding removes stored location details. */
async function saveJpeg(bytes: Uint8Array) {
  const { data, info } = await sharp(bytes, { limitInputPixels: 60_000_000 }).rotate().resize(1920, 1920, { fit: "inside", withoutEnlargement: true }).flatten({ background: "#fff" }).jpeg({ quality: 86 }).toBuffer({ resolveWithObject: true });
  return Math.min(info.width, info.height) < 250 ? undefined : save(data, "jpg");
}
export async function savePost(_: State, f: FormData): Promise<State> {
  const user = await requireUser();
  const topic = text(f, "topic", 120), body = text(f, "body", 10_000).replace(/\r\n/g, "\n"), button = text(f, "button"), link = text(f, "link", 500), date = text(f, "planned_for", 10);
  if (topic.length < 4) return { error: "Give the post a topic." };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) return { error: "Choose the day you want to post it." };
  if (body.length > maxPostLength) return { error: `The text has ${body.length} characters. Google allows ${maxPostLength}.` };
  if (!Object.hasOwn(postButtons, button)) return { error: "Choose a button." };
  if (link && !(link.startsWith("https://") && URL.canParse(link))) return { error: "The link must start with https://" };
  if ((button === "learn" || button === "book") && !link) return { error: "Add the link that the button opens." };
  const values = [topic, body, button, link, date, now()] as const;
  if (f.get("id")) {
    const n = id(f), post = getPost(n);
    if (!post) return { error: "This post no longer exists." };
    if (!body && post.status !== "draft") return { error: "Write the text first, or change the status back to draft." };
    run("UPDATE google_posts SET topic = ?, body = ?, button = ?, link = ?, planned_for = ?, updated_at = ? WHERE id = ?", ...values, n);
    audit(user.email, "google post saved", String(n));
    refreshPosts();
    const onGoogle = post.status === "scheduled" || post.status === "posted";
    return { ok: `Saved.${onGoogle ? " Change it on Google too, because this page can't do that." : ""}${hasContactDetails(body) ? " Google may refuse a post with a phone number or email address in the text. Use the Call now button instead." : ""}` };
  }
  const n = Number(run("INSERT INTO google_posts (topic, body, button, link, planned_for, updated_at, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)", ...values, now()).lastInsertRowid);
  audit(user.email, "google post planned", String(n));
  refreshPosts();
  redirect(`/admin/posts/${n}`);
}
/** Adds one idea to the plan, or all the first posts that are not in it yet, each on the next free Tuesday. */
export async function planIdeas(f: FormData) {
  const user = await requireUser();
  const projects = getProjects(), key = text(f, "key");
  const chosen = key ? ideas(projects).filter((i) => i.key === key) : starters;
  for (const idea of chosen) {
    if (one("SELECT 1 AS x FROM google_posts WHERE idea = ?", idea.key)) continue;
    let photo = idea.photo;
    if (!photo) {
      const cover = one<{ stored_name: string }>("SELECT i.stored_name FROM project_images i JOIN projects p ON p.id = i.project_id WHERE 'project:' || p.slug = ? ORDER BY i.position, i.id", idea.key);
      try { if (cover) photo = (await saveJpeg(new Uint8Array(await read(cover.stored_name)))) ?? ""; } catch { /* The post is still useful without its photo. */ }
    }
    const date = nextSlot(all<{ planned_for: string }>("SELECT planned_for FROM google_posts").map((p) => p.planned_for));
    const added = run("INSERT OR IGNORE INTO google_posts (topic, body, button, link, photo, planned_for, idea, created_at, updated_at) VALUES (?, ?, 'learn', ?, ?, ?, ?, ?, ?)", idea.topic, idea.body, idea.link, photo, date, idea.key, now(), now()).changes;
    if (added) audit(user.email, "google post planned", idea.topic);
    else await remove(uploadedPhoto(photo));
  }
  refreshPosts();
}
export async function setPostStatus(_: State, f: FormData): Promise<State> {
  const user = await requireUser();
  const status = text(f, "status"), post = getPost(id(f));
  if (!Object.hasOwn(postStatuses, status)) throw new Error("Unknown status");
  if (!post) return { error: "This post no longer exists." };
  if (!post.body && status !== "draft") return { error: "Write and save the text first." };
  run("UPDATE google_posts SET status = ?, posted_on = ?, updated_at = ? WHERE id = ?", status, status === "posted" ? post.posted_on || today() : "", now(), post.id);
  audit(user.email, "google post status", `${post.id}: ${status}`);
  refreshPosts();
}
export async function setPostPhoto(_: State, f: FormData): Promise<State> {
  const user = await requireUser();
  const post = getPost(id(f)), file = f.get("photo"), slug = text(f, "website_photo");
  if (!post) return { error: "This post no longer exists." };
  let photo: string | undefined;
  if (file && typeof file !== "string" && file.size) {
    const bytes = new Uint8Array(await file.arrayBuffer());
    if (file.size > maxFileBytes || !sniff(bytes)?.mime.startsWith("image/")) return { error: "Use a JPG, PNG or WebP photo of up to 8 MB." };
    try { photo = await saveJpeg(bytes); } catch { return { error: "This file could not be read as a photo." }; }
    if (!photo) return { error: "This photo is too small. Google needs at least 250 by 250 pixels." };
  } else if (portfolio.some((p) => p.slug === slug)) photo = slug;
  if (!photo) return { error: "Choose a photo first." };
  run("UPDATE google_posts SET photo = ?, updated_at = ? WHERE id = ?", photo, now(), post.id);
  await remove(uploadedPhoto(post.photo));
  audit(user.email, "google post photo changed", String(post.id));
  refreshPosts();
  return { ok: "Photo changed." };
}
export async function deletePost(f: FormData) {
  const user = await requireUser();
  const post = getPost(id(f));
  if (!f.get("sure")) return;
  if (post) {
    run("DELETE FROM google_posts WHERE id = ?", post.id);
    await remove(uploadedPhoto(post.photo));
    audit(user.email, "google post deleted", post.topic);
  }
  refreshPosts();
  redirect("/admin/posts");
}

/* Staff and settings */
export async function changePassword(_: State, f: FormData): Promise<State> {
  const user = await requireUser();
  const next = String(f.get("next") ?? "");
  const row = one<{ password_hash: string }>("SELECT password_hash FROM users WHERE id = ?", user.id)!;
  if (!(await verifyPassword(String(f.get("current") ?? "").slice(0, 200), row.password_hash))) return { error: "Your current password is not correct." };
  if (next.length < minPasswordLength || next.length > 200) return { error: `Use at least ${minPasswordLength} characters.` };
  run("UPDATE users SET password_hash = ? WHERE id = ?", await hashPassword(next), user.id);
  endSessions(user.id);
  audit(user.email, "password changed");
  redirect("/admin/login");
}
export async function addUser(_: State, f: FormData): Promise<State> {
  const user = await requireUser("admin");
  const email = text(f, "email", 254).toLowerCase(), name = text(f, "name", 80), role = f.get("role") === "admin" ? "admin" : "staff", password = String(f.get("password") ?? "");
  if (!emailShape.test(email) || !name) return { error: "Enter a name and an email address." };
  if (password.length < minPasswordLength || password.length > 200) return { error: `Use a password of at least ${minPasswordLength} characters.` };
  if (one("SELECT 1 AS x FROM users WHERE email = ?", email)) return { error: "That email address already has an account." };
  run("INSERT INTO users (email, name, role, password_hash, created_at) VALUES (?, ?, ?, ?, ?)", email, name, role, await hashPassword(password), now());
  audit(user.email, "account created", `${email} (${role})`);
  revalidatePath("/admin/settings");
  return { ok: `${name} can sign in. Share the password in person and ask them to change it.` };
}
export async function toggleUser(f: FormData) {
  const user = await requireUser("admin");
  const n = id(f);
  if (n === user.id) return;
  run("UPDATE users SET active = 1 - active WHERE id = ?", n);
  endSessions(n);
  audit(user.email, "account enabled or disabled", String(n));
  revalidatePath("/admin/settings");
}
export async function saveNotifyEmail(_: State, f: FormData): Promise<State> {
  const user = await requireUser("admin");
  const email = text(f, "email", 254);
  if (!emailShape.test(email)) return { error: "Enter an email address." };
  run("INSERT INTO settings VALUES ('notify_email', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value", email);
  audit(user.email, "notification address changed");
  return { ok: "Saved. New enquiries will go to this address." };
}
