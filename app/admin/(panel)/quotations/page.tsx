import Link from "next/link";
import { day, quoteStatuses, type QuotationRow } from "@/lib/admin";
import { quoteTotal, rand } from "@/lib/money";
import { requireUser } from "@/lib/server/auth";
import { all } from "@/lib/server/db";

export const metadata = { title: "Quotations" };
export default async function Quotations() {
  await requireUser();
  const rows = all<QuotationRow & { name: string }>("SELECT q.*, e.name FROM quotations q JOIN enquiries e ON e.id = q.enquiry_id ORDER BY q.id DESC LIMIT 500");
  return (
    <>
      <h1>Quotations</h1>
      <section className="panel">{rows.length ? <table className="table stack"><thead><tr><th>Number</th><th>Customer</th><th>For</th><th>Created</th><th className="num">Total</th><th>Status</th></tr></thead><tbody>
        {rows.map((q) => <tr key={q.id}><td data-l="Number"><Link href={`/admin/quotations/${q.id}`}>{q.number}</Link></td><td data-l="Customer">{q.name}</td><td data-l="For">{q.title}</td><td data-l="Created">{day(q.created_at)}</td><td data-l="Total" className="num">{rand(quoteTotal(JSON.parse(q.items)))}</td><td data-l="Status"><span className={`tag ${q.status}`}>{quoteStatuses[q.status]}</span></td></tr>)}
      </tbody></table> : <p className="muted">Open an enquiry to create its first quotation.</p>}</section>
    </>
  );
}
