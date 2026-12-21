import Link from "next/link";
import { statuses, when, type EnquiryRow } from "@/lib/admin";
import { requireUser } from "@/lib/server/auth";
import { all, one } from "@/lib/server/db";

export const metadata = { title: "Enquiries" };
const size = 25;
export default async function Enquiries({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const user = await requireUser();
  const get = async (k: string) => String((await searchParams)[k] ?? "");
  const [status, q, page] = [await get("status"), (await get("q")).slice(0, 100), Math.max(1, Math.trunc(Number(await get("page"))) || 1)];
  const known = Object.hasOwn(statuses, status) ? status : "";
  const like = `%${q.replace(/[\\%_]/g, "\\$&")}%`;
  const where = "(? = '' AND status <> 'spam' OR status = ?) AND (name LIKE ? ESCAPE '\\' OR email LIKE ? ESCAPE '\\' OR phone LIKE ? ESCAPE '\\' OR reference LIKE ? ESCAPE '\\' OR location LIKE ? ESCAPE '\\')";
  const args = [known, known, like, like, like, like, like];
  const total = one<{ n: number }>(`SELECT COUNT(*) AS n FROM enquiries WHERE ${where}`, ...args)!.n;
  const rows = all<EnquiryRow>(`SELECT * FROM enquiries WHERE ${where} ORDER BY id DESC LIMIT ? OFFSET ?`, ...args, size, (page - 1) * size);
  const link = (p: number) => `/admin/enquiries?${new URLSearchParams({ status: known, q, page: String(p) })}`;
  return (
    <>
      <div className="ahead"><h1>Enquiries</h1>{user.role === "admin" && <a className="btn line small" href="/admin/enquiries/export">Download as CSV</a>}</div>
      <form className="panel inline" method="get">
        <div className="field"><label htmlFor="q">Search</label><input id="q" name="q" type="search" defaultValue={q} placeholder="Name, phone, email, reference or area" /></div>
        <div className="field"><label htmlFor="status">Status</label><select id="status" name="status" defaultValue={known}><option value="">All except spam</option>{Object.entries(statuses).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
        <button className="btn small" type="submit">Show</button>
      </form>
      <section className="panel">
        <p className="muted">{total} {total === 1 ? "enquiry" : "enquiries"}</p>
        {rows.length > 0 && <table className="table stack"><thead><tr><th>Received</th><th>Name</th><th>Service</th><th>Location</th><th>Budget</th><th>Status</th></tr></thead><tbody>
          {rows.map((e) => <tr key={e.id}><td data-l="Received">{when(e.created_at)}</td><td data-l="Name"><Link href={`/admin/enquiries/${e.id}`}>{e.name}</Link><div className="muted">{e.reference}</div></td><td data-l="Service">{e.kind === "career" ? `Job application${e.service ? `: ${e.service}` : ""}` : e.service}</td><td data-l="Location">{e.location}</td><td data-l="Budget">{e.budget}</td><td data-l="Status"><span className={`tag ${e.status}`}>{statuses[e.status]}</span></td></tr>)}
        </tbody></table>}
        {total > size && <div className="btns">{page > 1 && <Link className="btn line small" href={link(page - 1)}>Newer</Link>}{page * size < total && <Link className="btn line small" href={link(page + 1)}>Older</Link>}</div>}
      </section>
    </>
  );
}
