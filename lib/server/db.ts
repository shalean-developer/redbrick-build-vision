import "server-only";
import type { DatabaseSync, SQLInputValue } from "node:sqlite";
import { openDatabase } from "./open-db.mjs";

/** One connection per process, kept across hot reloads in development. */
const store = globalThis as { siteDb?: DatabaseSync };
export const db = () => (store.siteDb ??= openDatabase() as DatabaseSync);

export const all = <T>(sql: string, ...params: SQLInputValue[]) =>
  db().prepare(sql).all(...params).map((row) => ({ ...row })) as T[];
export const one = <T>(sql: string, ...params: SQLInputValue[]) => {
  const row = db().prepare(sql).get(...params);
  return row ? ({ ...row } as T) : undefined;
};
export const run = (sql: string, ...params: SQLInputValue[]) => db().prepare(sql).run(...params);

export function transaction<T>(work: () => T): T {
  db().exec("BEGIN IMMEDIATE");
  try {
    const result = work();
    db().exec("COMMIT");
    return result;
  } catch (error) {
    db().exec("ROLLBACK");
    throw error;
  }
}

export const now = () => new Date().toISOString();
export const audit = (actor: string, action: string, detail = "") =>
  run("INSERT INTO audit_log (at, actor, action, detail) VALUES (?, ?, ?, ?)", now(), actor, action, detail);
export const setting = (key: string) => one<{ value: string }>("SELECT value FROM settings WHERE key = ?", key)?.value;
