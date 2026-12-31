import { existsSync, readFileSync, readdirSync } from "node:fs";
import { expect, test } from "vitest";
import { csvCell, whatsappNumber } from "@/lib/admin";
import { blogPosts } from "@/lib/blog";
import { areas } from "@/lib/locations";
import { checkEnquiry, enquiryText, readEnquiry } from "@/lib/enquiry";
import { parseItems, quoteTotal, rand } from "@/lib/money";
import { portfolio, serviceImage } from "@/lib/projects";
import { getService, services } from "@/lib/services";

const good = { kind: "quote", name: "Test Person", email: "Test@Example.com", phone: "082 123 4567", service: "Tiling", location: "Bellville", budget: "", message: "Tile one bathroom floor." };
const read = (o: object) => readEnquiry((k) => (o as Record<string, unknown>)[k]);

test("a complete request passes, and the email address is normalised", () => {
  const e = read(good);
  expect(checkEnquiry(e)).toEqual({});
  expect(e.email).toBe("test@example.com");
});
test("every required field is reported, and values outside the lists are refused", () => {
  expect(Object.keys(checkEnquiry(read({}))).sort()).toEqual(["email", "location", "message", "name", "phone", "service"]);
  expect(checkEnquiry(read({ ...good, service: "<b>x</b>", budget: "R1" }))).toMatchObject({ service: expect.any(String), budget: expect.any(String) });
  expect(checkEnquiry(read({ ...good, kind: "career", service: "Carpenter", location: "" }))).toEqual({});
});
test.each(["a@b.co>,c@d.co", "a@b", "a b@c.co", "a@b.co\nBcc: x@y.co"])("refuses the email address %j", (email) => expect(checkEnquiry(read({ ...good, email })).email).toBeTruthy());
test("line breaks cannot be smuggled into single-line fields", () => {
  expect(read({ ...good, name: "A\r\nB" }).name).toBe("A B");
  expect(enquiryText(read(good))).toBe("Name: Test Person\nPhone: 082 123 4567\nEmail: test@example.com\nService: Tiling\nLocation: Bellville\n\nTile one bathroom floor.");
});

test("quotation totals are exact", () => {
  const items = parseItems("Pavers | 40.5 | R1 285.50\nLabour|3|0.10");
  expect(quoteTotal(items)).toBe(5_206_305);
  expect(rand(quoteTotal(items))).toBe("R52 063.05");
  expect(rand(123_456_789_00)).toBe("R123 456 789.00");
  for (const bad of ["Pavers", "x | 0 | 5", "x | 1 | -5", "| 1 | 5", "x | one | 5"]) expect(() => parseItems(bad)).toThrow("Line 1");
});
test("exports cannot run formulas in a spreadsheet", () => {
  expect(csvCell('=HYPERLINK("x")')).toBe('"\'=HYPERLINK(""x"")"');
  expect(csvCell("+27 82")).toBe('"\'+27 82"');
  expect(csvCell("Plain")).toBe('"Plain"');
});
test("WhatsApp numbers are international", () => { expect(whatsappNumber("082 123 4567")).toBe("27821234567"); expect(whatsappNumber("+44 20 7946 0000")).toBe("442079460000"); });

test("services, projects and guides refer to each other correctly", () => {
  for (const s of services) {
    expect(serviceImage(s.slug)).toBeTruthy();
    for (const r of s.related) expect(getService(r), r).toBeTruthy();
    for (const g of s.guides) expect(blogPosts.some((p) => p.slug === g), g).toBe(true);
  }
  expect(new Set(portfolio.map((p) => p.slug)).size).toBe(portfolio.length);
  for (const p of portfolio) { expect(getService(p.service)).toBeTruthy(); expect(p.completedOn + p.stage).toBe(""); }
});
test("the area and year of a job are given together, and one job is still without them", () => {
  expect(portfolio.filter((p) => !p.year).map((p) => p.slug)).toEqual(["flat-roof-bitumen-coating"]);
  for (const p of portfolio) expect(p.location === "Cape Town area", p.slug).toBe(!p.year);
});
test("area pages are complete and written individually", () => {
  const own = ["slug", "name", "description", "lead", "about"] as const;
  for (const k of own) expect(new Set(areas.map((a) => a[k])).size, k).toBe(areas.length);
  const lines = areas.flatMap((a) => [...a.checks, ...a.jobs.map((j) => j.why)]);
  expect(lines.filter((l, i) => lines.indexOf(l) !== i)).toEqual([]);
  for (const a of areas) { expect(a.jobs).toHaveLength(3); for (const j of a.jobs) expect(getService(j.service), j.service).toBeTruthy(); }
});

test("claims without evidence do not return to the public site", () => {
  const files = ["app/(site)", "components", "lib"].flatMap((d) => readdirSync(d, { recursive: true }).map((f) => `${d}/${f}`)).filter((f) => /\.tsx?$/.test(f) && existsSync(f));
  for (const f of files) expect(readFileSync(f, "utf8"), f).not.toMatch(/24 hours|one business day|certified professionals|James M|maintains appropriate insurance|Dock Road|100\+/i);
});

test("guides are plain, and every link in them goes to a real page", () => {
  const pages = new Set([...services.map((s) => `/services/${s.slug}`), ...areas.map((a) => `/locations/${a.slug}`), ...blogPosts.map((p) => `/blog/${p.slug}`), "/partners/shalean-cleaning-services"]);
  for (const post of blogPosts) {
    const text = JSON.stringify(post);
    for (const [, path] of text.matchAll(/\]\(([^)]+)\)/g)) expect(pages.has(path), `${post.slug} links to ${path}`).toBe(true);
    expect(text, post.slug).not.toMatch(/substrate|MEP|hold-point|programme-|sanware|callbacks/i);
    expect(getService(post.service), post.slug).toBeTruthy();
  }
});

test("no public folder shares its name with a page", () => {
  // Plesk adds a slash to the address of a real folder and Next.js removes it again, which never ends.
  const pages = readdirSync("app/(site)").concat("admin", "api");
  const folders = readdirSync("public", { withFileTypes: true }).filter((f) => f.isDirectory()).map((f) => f.name);
  expect(folders.filter((f) => pages.includes(f))).toEqual([]);
});
