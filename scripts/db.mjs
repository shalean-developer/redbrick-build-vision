// Database tasks. Usage: npm run db -- migrate | status | backup [file] | rollback <version>
import { existsSync, mkdirSync } from "node:fs";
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

if (task === "migrate") { const db = openDatabase(); console.log(`Database is at version ${migrate(db)}`); }
else if (task === "status") {
  if (!existsSync(file)) console.log(`No database yet at ${file}`);
  else console.log(`${file}\nVersion ${new DatabaseSync(file).prepare("SELECT MAX(id) v FROM schema_migrations").get().v} of ${migrations.at(-1).id}`);
}
else if (task === "backup" && existsSync(file)) backup(value);
else if (task === "rollback" && /^\d+$/.test(value ?? "") && existsSync(file)) {
  backup();
  const db = new DatabaseSync(file);
  db.exec("PRAGMA foreign_keys = ON");
  console.log(`Database is at version ${migrate(db, Number(value))}`);
}
else { console.error("Usage: npm run db -- migrate | status | backup [file] | rollback <version>"); process.exit(1); }
