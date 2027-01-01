import Link from "next/link";
import { when } from "@/lib/admin";
import { requireUser } from "@/lib/server/auth";
import { all } from "@/lib/server/db";

export const metadata = { title: "Customers" };
type Row = { id: number; name: string; email: string; phone: string; n: number; latest: number; at: string; won: number };
export default async function Customers() {
  await requireUser();
  const rows = all<Row>("SELECT c.id, c.name, c.email, c.phone, COUNT(e.id) AS n, MAX(e.id) AS latest, MAX(e.created_at) AS at, SUM(e.status = 'won') AS won FROM customers c JOIN enquiries e ON e.customer_id = c.id AND e.kind = 'quote' AND e.status <> 'spam' GROUP BY c.id ORDER BY latest DESC LIMIT 500");
  return (
    <>
      <h1>Customers</h1>
      <section className="panel">{rows.length ? <table className="table stack"><thead><tr><th>Name</th><th>Phone</th><th>Email</th><th className="num">Requests</th><th className="num">Won</th><th>Latest</th></tr></thead><tbody>
        {rows.map((c) => <tr key={c.id}><td data-l="Name"><Link href={`/admin/enquiries/${c.latest}`}>{c.name}</Link></td><td data-l="Phone">{c.phone}</td><td data-l="Email">{c.email}</td><td data-l="Requests" className="num">{c.n}</td><td data-l="Won" className="num">{c.won}</td><td data-l="Latest">{when(c.at)}</td></tr>)}
      </tbody></table> : <p className="muted">Customers are added when they send a quote request.</p>}</section>
    </>
  );
}
