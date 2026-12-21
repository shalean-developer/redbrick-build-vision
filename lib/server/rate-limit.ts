import "server-only";
import { createHash } from "node:crypto";
import { one, run, transaction } from "./db";

/** Hashed, so visitor addresses are never stored in readable form. */
const key = (bucket: string) => createHash("sha256").update(bucket).digest("hex");

/** Counts this attempt and returns false when `max` within `minutes` has been used up. */
export function allow(bucket: string, max: number, minutes: number): boolean {
  const since = Date.now() - minutes * 60_000;
  const k = key(bucket);
  return transaction(() => {
    run("DELETE FROM rate_events WHERE at < ?", Date.now() - 24 * 60 * 60_000);
    const used = one<{ n: number }>("SELECT COUNT(*) AS n FROM rate_events WHERE bucket = ? AND at >= ?", k, since)!.n;
    if (used >= max) return false;
    run("INSERT INTO rate_events (bucket, at) VALUES (?, ?)", k, Date.now());
    return true;
  });
}
export const forget = (bucket: string) => run("DELETE FROM rate_events WHERE bucket = ?", key(bucket));

/** The address added by our own proxy. The left-most forwarded value can be forged, so it is not used. */
export const clientAddress = (headers: Headers) =>
  headers.get("x-real-ip")?.trim() || headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() || "unknown";
