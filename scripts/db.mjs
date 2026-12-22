// Database tasks. Usage: npm run db -- migrate | status | backup [file] | nightly | rollback <version>
import { existsSync, linkSync, mkdirSync, readdirSync, renameSync, rmSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { migrate, migrations } from "../lib/server/migrations.mjs";
import { dataDir, openDatabase } from "../lib/server/open-db.mjs";

const file = path.join(dataDir(), "site.db");
const [task, value] = process.argv.slice(2);

function backup(target) {
  target ??= path.join(dataDir(), "backups", `site-${new Date().toISOString().replace(/[:.]/g, "-")}.db`);
  if (existsSync(target)) throw new Error(`${target} already exists`);
  mkdirSync(path.dirname(target), { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(file);
  db.prepare("VACUUM INTO ?").run(target);
  db.close();
  const check = new DatabaseSync(target, { readOnly: true });
  if (check.prepare("PRAGMA integrity_check").get().integrity_check !== "ok") throw new Error("The backup failed its integrity check");
  check.close();
  console.log(`Backup written and checked: ${target}`);
}

/**
 * One dated folder per day with the database and the uploads, keeping the newest 14. Run by a scheduled task.
 * Uploads never change after they are saved, so they are linked instead of copied: they take no extra space,
 * and a file deleted on the site stays in the older backups until those are removed.
 */
const keep = 14;
function nightly() {
  const root = path.join(dataDir(), "backups"), uploads = path.join(dataDir(), "uploads");
  const name = `nightly-${new Date().toISOString().slice(0, 10)}`, part = path.join(root, `${name}.part`);
  rmSync(part, { recursive: true, force: true });
  mkdirSync(path.join(part, "uploads"), { recursive: true, mode: 0o700 });
  backup(path.join(part, "site.db"));
  const files = existsSync(uploads) ? readdirSync(uploads) : [];
  for (const f of files) {
    try { linkSync(path.join(uploads, f), path.join(part, "uploads", f)); }
    catch (error) { if (error.code !== "ENOENT") throw error; } // deleted on the site a moment ago
  }
  rmSync(path.join(root, name), { recursive: true, force: true });
  renameSync(part, path.join(root, name));
  const old = readdirSync(root).filter((f) => /^nightly-\d{4}-\d\d-\d\d$/.test(f)).sort().slice(0, -keep);
  for (const f of old) rmSync(path.join(root, f), { recursive: true });
  console.log(`Nightly backup complete: ${name}, ${files.length} uploaded file(s), ${old.length} old backup(s) removed`);
}

if (task === "migrate") { const db = openDatabase(); console.log(`Database is at version ${migrate(db)}`); }
else if (task === "status") {
  if (!existsSync(file)) console.log(`No database yet at ${file}`);
  else console.log(`${file}\nVersion ${new DatabaseSync(file).prepare("SELECT MAX(id) v FROM schema_migrations").get().v} of ${migrations.at(-1).id}`);
}
else if (task === "backup" && existsSync(file)) backup(value);
else if (task === "nightly" && existsSync(file)) nightly();
else if (task === "rollback" && /^\d+$/.test(value ?? "") && existsSync(file)) {
  backup();
  const db = new DatabaseSync(file);
  db.exec("PRAGMA foreign_keys = ON");
  console.log(`Database is at version ${migrate(db, Number(value))}`);
}
else { console.error("Usage: npm run db -- migrate | status | backup [file] | nightly | rollback <version>"); process.exit(1); }
