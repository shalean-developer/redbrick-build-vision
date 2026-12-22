// A clean, separate database for browser tests. It never touches real data.
import { rmSync } from "node:fs";
import { openDatabase } from "../../lib/server/open-db.mjs";
import { hashPassword } from "../../lib/server/password.mjs";

if (!process.env.DATA_DIR?.startsWith("test-results/")) throw new Error("Refusing to reset a folder that is not test data");
rmSync(process.env.DATA_DIR, { recursive: true, force: true });
const db = openDatabase();
const add = db.prepare("INSERT INTO users (email, name, role, password_hash, created_at) VALUES (?, ?, ?, ?, '2026-01-01')");
add.run("admin@example.test", "Test Admin", "admin", await hashPassword("browser-test-admin"));
add.run("staff@example.test", "Test Staff", "staff", await hashPassword("browser-test-staff"));
