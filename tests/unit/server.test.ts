import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { afterAll, beforeAll, describe, expect, test, vi } from "vitest";
import { migrate, migrations } from "@/lib/server/migrations.mjs";
import { hashPassword, verifyPassword } from "@/lib/server/password.mjs";

const dir = mkdtempSync(path.join(tmpdir(), "edlick-"));
beforeAll(() => { process.env.DATA_DIR = dir; });
afterAll(() => rmSync(dir, { recursive: true, force: true }));
const png = Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0]);
const body = { kind: "quote", name: "Test Person", email: "test@example.com", phone: "0821234567", service: "Tiling", location: "Bellville", budget: "", message: "Tile one bathroom floor." };

describe("migrations", () => {
  test("go up, roll back to empty and go up again", () => {
    const db = new DatabaseSync(":memory:");
    const tables = () => db.prepare("SELECT COUNT(*) AS n FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'").get()!.n;
    expect(migrate(db)).toBe(migrations.at(-1)!.id);
    const full = tables();
    expect(migrate(db, 0)).toBe(0);
    expect(tables()).toBe(1);
    expect(migrate(db)).toBe(migrations.at(-1)!.id);
    expect(tables()).toBe(full);
  });
  test("running again keeps existing records", () => {
    const db = new DatabaseSync(":memory:");
    migrate(db);
    db.exec("INSERT INTO settings VALUES ('k', 'v')");
    migrate(db);
    expect(db.prepare("SELECT value FROM settings").get()).toEqual({ value: "v" });
  });
  test("a failing step leaves nothing behind", () => {
    const db = new DatabaseSync(":memory:");
    migrations.push({ id: 99, name: "broken", up: "CREATE TABLE half (a TEXT); NOT SQL;", down: "" });
    try {
      expect(() => migrate(db)).toThrow();
      expect(db.prepare("SELECT name FROM sqlite_master WHERE name = 'half'").get()).toBeUndefined();
      expect(db.prepare("SELECT MAX(id) AS v FROM schema_migrations").get()!.v).toBe(migrations.at(-2)!.id);
    } finally { migrations.pop(); }
  });
});

test("passwords are salted and only the right one matches", async () => {
  const [a, b] = await Promise.all([hashPassword("correct horse battery"), hashPassword("correct horse battery")]);
  expect(a).not.toBe(b);
  expect(await verifyPassword("correct horse battery", a)).toBe(true);
  expect(await verifyPassword("wrong", a)).toBe(false);
});

test("files are recognised by content, and paths cannot leave the folder", async () => {
  const { sniff, read, remove } = await import("@/lib/server/files");
  expect(sniff(png)?.mime).toBe("image/png");
  expect(sniff(new TextEncoder().encode("<svg onload=alert(1)>"))).toBeUndefined();
  expect(sniff(new TextEncoder().encode("MZ program"))).toBeUndefined();
  expect(() => read("../site.db")).toThrow();
  expect(() => remove(["../../etc/passwd"])).toThrow();
});

test("the rate limit stops the attempt after the last allowed one", async () => {
  const { allow, forget, clientAddress } = await import("@/lib/server/rate-limit");
  expect([1, 2, 3].map(() => allow("x", 2, 1))).toEqual([true, true, false]);
  expect(allow("y", 2, 1)).toBe(true);
  forget("x");
  expect(allow("x", 2, 1)).toBe(true);
  expect(clientAddress(new Headers({ "x-forwarded-for": "6.6.6.6, 10.0.0.1" }))).toBe("10.0.0.1");
});

describe("contact endpoint", () => {
  const send = async (fields: object = {}, files: File[] = [], headers: Record<string, string> = {}) => {
    const { POST } = await import("@/app/api/contact/route");
    const form = new FormData();
    for (const [k, v] of Object.entries({ ...body, ...fields })) form.set(k, v);
    for (const f of files) form.append("files", f);
    const raw = new Request("http://localhost/api/contact", { method: "POST", body: form });
    const bytes = await raw.arrayBuffer();
    const response = await POST(new Request(raw.url, { method: "POST", body: bytes, headers: { "content-type": raw.headers.get("content-type")!, "content-length": String(bytes.byteLength), host: "localhost", "x-real-ip": String(Math.random()), ...headers } }));
    return { status: response.status, body: await response.json() };
  };
  const count = async (table: string) => (await import("@/lib/server/db")).one<{ n: number }>(`SELECT COUNT(*) AS n FROM ${table}`)!.n;

  test("stores a request with its file and gives a reference", async () => {
    const result = await send({}, [new File([png], "../plan<1>.png", { type: "text/html" })]);
    expect(result).toMatchObject({ status: 200, body: { ok: true, reference: expect.stringMatching(/^TE-[2-9A-Z]{6}$/) } });
    const { one } = await import("@/lib/server/db");
    expect(one("SELECT original_name, mime FROM enquiry_files")).toEqual({ original_name: ".._plan_1_.png", mime: "image/png" });
  });
  test("refuses bad input, disguised files, other websites and floods without storing anything", async () => {
    const before = [await count("enquiries"), readdirSync(path.join(dir, "uploads")).length];
    expect((await send({ email: "nope" })).body.fields).toHaveProperty("email");
    expect((await send({}, [new File(["<script>"], "photo.png", { type: "image/png" })])).status).toBe(415);
    expect((await send({}, Array.from({ length: 6 }, () => new File([png], "a.png")))).status).toBe(400);
    expect((await send({}, [], { origin: "https://evil.example" })).status).toBe(403);
    expect((await send({}, [], { origin: "null" })).status).toBe(403);
    expect(await send({ company_website: "spam" })).toEqual({ status: 200, body: { ok: true, reference: "" } });
    for (let i = 0; i < 8; i++) await send({ email: "nope" }, [], { "x-real-ip": "9.9.9.9" });
    expect((await send({}, [], { "x-real-ip": "9.9.9.9" })).status).toBe(429);
    expect([await count("enquiries"), readdirSync(path.join(dir, "uploads")).length]).toEqual(before);
  });
  test("a second request never overwrites the customer's saved details", async () => {
    await send({ name: "Someone Else", phone: "0830000000" });
    const { one } = await import("@/lib/server/db");
    expect(one("SELECT name, phone FROM customers WHERE email = 'test@example.com'")).toEqual({ name: "Test Person", phone: "0821234567" });
    expect(await count("customers")).toBe(1);
  });
  test("does not claim success when the request was neither saved nor emailed", async () => {
    const { db } = await import("@/lib/server/db");
    const quiet = vi.spyOn(console, "error").mockImplementation(() => {});
    const broken = vi.spyOn(db(), "exec").mockImplementation(() => { throw new Error("disk full"); });
    try { expect((await send()).status).toBe(503); } finally { broken.mockRestore(); quiet.mockRestore(); }
  });
});

test("the nightly backup can be restored, keeps deleted files and removes only its own old folders", () => {
  const data = mkdtempSync(path.join(tmpdir(), "nightly-")), backups = path.join(data, "backups");
  const run = (...args: string[]) => execFileSync(process.execPath, ["scripts/db.mjs", ...args], { env: { ...process.env, DATA_DIR: data }, stdio: "pipe" }).toString();
  try {
    expect(() => run("nightly")).toThrow();
    run("migrate");
    const live = new DatabaseSync(path.join(data, "site.db"));
    live.exec("INSERT INTO settings VALUES ('k', 'before')");
    mkdirSync(path.join(data, "uploads"));
    writeFileSync(path.join(data, "uploads", "a.png"), "picture");
    for (let d = 1; d <= 20; d++) mkdirSync(path.join(backups, `nightly-2026-01-${String(d).padStart(2, "0")}`), { recursive: true });
    writeFileSync(path.join(backups, "site-manual.db"), "keep me");
    expect(run("nightly")).toContain("1 uploaded file(s), 7 old backup(s) removed");
    expect(run("nightly")).toContain("0 old backup(s) removed");
    live.exec("UPDATE settings SET value = 'after'");
    rmSync(path.join(data, "uploads", "a.png"));
    const names = readdirSync(backups);
    expect(names.filter((n) => n.startsWith("nightly-"))).toHaveLength(14);
    expect(names).toContain("site-manual.db");
    expect(names.some((n) => n.endsWith(".part"))).toBe(false);
    const today = path.join(backups, `nightly-${new Date().toISOString().slice(0, 10)}`);
    expect(readFileSync(path.join(today, "uploads", "a.png"), "utf8")).toBe("picture");
    expect(new DatabaseSync(path.join(today, "site.db")).prepare("SELECT value FROM settings").get()).toEqual({ value: "before" });
    expect(existsSync(path.join(today, "site.db-wal"))).toBe(false);
  } finally { rmSync(data, { recursive: true, force: true }); }
});
