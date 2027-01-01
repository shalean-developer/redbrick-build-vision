// Builds the static staging copy into out/. It has no server, so the dashboard and form endpoint are left out,
// forms hand over to WhatsApp, and every page asks search engines not to index it.
// The work happens in a scratch copy, so an interrupted build can never leave the project half-changed.
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, renameSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd(), scratch = path.join(root, ".preview-build");
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "/b/team-edlick";
if (!/^(\/[a-z0-9-]+)*$/.test(base)) throw new Error(`Invalid base path: ${base}`);

const skip = new Set(["node_modules", ".git", ".next", "out", "data", "tests", "test-results", ".preview-build", "app/api", "app/admin", "components/admin", "package-lock.json"]);
rmSync(scratch, { recursive: true, force: true });
mkdirSync(scratch);
const copy = (dir = "") => {
  for (const entry of readdirSync(path.join(root, dir), { withFileTypes: true })) {
    const name = path.posix.join(dir, entry.name);
    if (skip.has(name) || entry.name.startsWith(".env")) continue;
    if (entry.isDirectory()) { mkdirSync(path.join(scratch, name)); copy(name); } else cpSync(path.join(root, name), path.join(scratch, name));
  }
};
copy();
symlinkSync("../node_modules", path.join(scratch, "node_modules"), "dir");

execFileSync(process.execPath, [path.join(root, "node_modules/next/dist/bin/next"), "build"], {
  cwd: scratch, stdio: "inherit", env: { ...process.env, NEXT_PUBLIC_STATIC_PREVIEW: "1", NEXT_PUBLIC_BASE_PATH: base },
});

const out = path.join(root, "out");
if (!existsSync(path.join(scratch, "out/contact/index.html")) || existsSync(path.join(scratch, "out/admin"))) throw new Error("The preview build is incomplete");
rmSync(out, { recursive: true, force: true });
renameSync(path.join(scratch, "out"), out);
writeFileSync(path.join(out, ".htaccess"), `DirectoryIndex index.html
Options -Indexes
ErrorDocument 404 ${base}/404.html
<IfModule mod_headers.c>
Header set X-Robots-Tag "noindex, nofollow"
Header set X-Content-Type-Options "nosniff"
Header set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>
<IfModule mod_rewrite.c>
RewriteEngine On
RewriteCond %{THE_REQUEST} \\s/+${base.slice(1)}/([^?\\s]*?)index\\.html(?:[?\\s]) [NC]
RewriteRule ^(.*/)?index\\.html$ ${base}/$1 [R=301,L,NE]
</IfModule>
`);
rmSync(scratch, { recursive: true, force: true });
console.log(`Preview written to out/ for ${base}/`);
