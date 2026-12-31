import Link from "next/link";
import { statuses, when, type EnquiryRow } from "@/lib/admin";
import { today } from "@/lib/posts";
import { requireUser } from "@/lib/server/auth";
import { all, one } from "@/lib/server/db";
import { emailReady } from "@/lib/server/email";

const count = (sql: string, ...p: string[]) => one<{ n: number }>(sql, ...p)!.n;

export default async function Overview() {
  await requireUser();
  const month = new Date(new Date().getTime() - 30 * 86_400_000).toISOString();
  const recent = all<EnquiryRow>("SELECT * FROM enquiries WHERE status = 'new' ORDER BY id DESC LIMIT 6");
  const byService = all<{ service: string; n: number }>("SELECT service, COUNT(*) AS n FROM enquiries WHERE kind = 'quote' AND status <> 'spam' AND created_at > ? GROUP BY service ORDER BY n DESC", month);
  const byStatus = all<{ status: keyof typeof statuses; n: number }>("SELECT status, COUNT(*) AS n FROM enquiries WHERE created_at > ? GROUP BY status", month);
  const most = Math.max(1, ...byService.map((s) => s.n));
  const missed = count("SELECT COUNT(*) AS n FROM enquiries WHERE notified = 0 AND status = 'new'");
  return (
    <>
      <h1>Overview</h1>
      {!emailReady() && <p className="alert">Email is not set up, so nobody is told about new enquiries. Check this page, or ask your developer to add the email key.</p>}
      {emailReady() && missed > 0 && <p className="alert">{missed} new {missed === 1 ? "enquiry was" : "enquiries were"} saved, but the notification email was not sent.</p>}
      <div className="kpis">
        <Link href="/admin/enquiries?status=new"><b>{count("SELECT COUNT(*) AS n FROM enquiries WHERE status = 'new'")}</b>New enquiries</Link>
        <Link href="/admin/enquiries?status=contacted"><b>{count("SELECT COUNT(*) AS n FROM enquiries WHERE status = 'contacted'")}</b>Being followed up</Link>
        <Link href="/admin/quotations"><b>{count("SELECT COUNT(*) AS n FROM quotations WHERE status = 'sent'")}</b>Quotes awaiting an answer</Link>
        <Link href="/admin/enquiries?status=won"><b>{count("SELECT COUNT(*) AS n FROM enquiries WHERE status = 'won'")}</b>Jobs won</Link>
        <Link href="/admin/projects"><b>{count("SELECT COUNT(*) AS n FROM projects WHERE published = 1")}</b>Projects added</Link>
        <Link href="/admin/posts"><b>{count("SELECT COUNT(*) AS n FROM google_posts WHERE status IN ('draft', 'ready') AND planned_for <= ?", today())}</b>Google posts due</Link>
      </div>
      <div className="acols">
        <section className="panel"><h2>Waiting for a first reply</h2>
          {recent.length ? <table className="table stack"><thead><tr><th>Received</th><th>Name</th><th>Service</th><th>Location</th></tr></thead><tbody>
            {recent.map((e) => <tr key={e.id}><td data-l="Received">{when(e.created_at)}</td><td data-l="Name"><Link href={`/admin/enquiries/${e.id}`}>{e.name}</Link></td><td data-l="Service">{e.kind === "career" ? "Job application" : e.service}</td><td data-l="Location">{e.location}</td></tr>)}
          </tbody></table> : <p className="muted">Nothing is waiting. New requests from the website appear here.</p>}
        </section>
        <section className="panel"><h2>Last 30 days</h2>
          {byService.length ? <ul className="bars">{byService.map((s) => <li key={s.service}><span>{s.service}</span><i style={{ width: `${(s.n / most) * 100}%` }} /><b>{s.n}</b></li>)}</ul> : <p className="muted">No quote requests yet.</p>}
          {byStatus.length > 0 && <p>{byStatus.map((s) => `${statuses[s.status]}: ${s.n}`).join(", ")}</p>}
        </section>
      </div>
    </>
  );
}
