import { csvCell, type EnquiryRow } from "@/lib/admin";
import { requireUser } from "@/lib/server/auth";
import { all, audit } from "@/lib/server/db";

const columns = ["reference", "created_at", "kind", "status", "name", "phone", "email", "service", "location", "budget", "message"] as const;
export async function GET() {
  const user = await requireUser("admin");
  const rows = all<EnquiryRow>("SELECT * FROM enquiries WHERE status <> 'spam' ORDER BY id DESC");
  audit(user.email, "enquiries exported", String(rows.length));
  const csv = [columns.join(","), ...rows.map((r) => columns.map((c) => csvCell(r[c])).join(","))].join("\r\n");
  return new Response(`\uFEFF${csv}`, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="enquiries-${new Date().toISOString().slice(0, 10)}.csv"`, "Cache-Control": "private, no-store" } });
}
