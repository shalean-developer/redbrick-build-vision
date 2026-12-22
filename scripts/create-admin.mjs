// Creates an administrator, or resets the password of an existing one.
//   npm run admin:create                               asks for the details
//   npm run admin:create -- you@example.com Your Name  makes a random password and shows it once (for Plesk, which cannot ask)
import { randomBytes } from "node:crypto";
import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import { openDatabase } from "../lib/server/open-db.mjs";
import { hashPassword, minPasswordLength } from "../lib/server/password.mjs";

let hide = false;
const output = new Writable({ write(chunk, _e, done) { if (!hide) process.stdout.write(chunk); done(); } });
const rl = createInterface({ input: process.stdin, output, terminal: process.stdin.isTTY });
const lines = rl[Symbol.asyncIterator]();
const ask = async (q, secret = false) => {
  process.stdout.write(q); hide = secret;
  const { value = "" } = await lines.next();
  hide = false; if (secret) process.stdout.write("\n");
  return value;
};
const [argEmail, ...argName] = process.argv.slice(2);
const email = (argEmail ?? await ask("Email: ")).trim().toLowerCase();
const name = (argEmail ? argName.join(" ") || "Administrator" : await ask("Name: ")).trim();
const password = argEmail ? randomBytes(15).toString("base64url") : await ask(`Password (at least ${minPasswordLength} characters, not shown): `, true);
rl.close();
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !name || password.length < minPasswordLength) {
  console.error(`Enter an email, a name and a password of at least ${minPasswordLength} characters.`);
  process.exit(1);
}
const db = openDatabase();
db.prepare("INSERT INTO users (email, name, role, password_hash, created_at) VALUES (?, ?, 'admin', ?, ?) ON CONFLICT(email) DO UPDATE SET name = excluded.name, role = 'admin', active = 1, password_hash = excluded.password_hash")
  .run(email, name, await hashPassword(password), new Date().toISOString());
db.prepare("DELETE FROM sessions WHERE user_id = (SELECT id FROM users WHERE email = ?)").run(email);
console.log(`${email} can now sign in at /admin`);
if (argEmail) console.log(`Temporary password: ${password}\nChange it under Settings after you sign in. It is not shown again.`);
