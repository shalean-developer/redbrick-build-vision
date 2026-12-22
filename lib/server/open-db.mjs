import { mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { migrate } from "./migrations.mjs";

/** Private storage: database and uploads. Must be outside `public` and kept between deployments. */
export const dataDir = () => path.resolve(/* turbopackIgnore: true */ process.env.DATA_DIR || "data");

export function openDatabase(file = path.join(dataDir(), "site.db")) {
  if (file !== ":memory:") mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(file);
  db.exec("PRAGMA busy_timeout = 5000; PRAGMA foreign_keys = ON; PRAGMA secure_delete = ON;");
  if (file !== ":memory:") db.exec("PRAGMA journal_mode = WAL;");
  migrate(db);
  return db;
}
