import Link from "next/link";
import { notFound } from "next/navigation";
import { ActionForm } from "@/components/admin/ActionForm";
import { quoteStatuses, statuses, whatsappNumber, when, type EnquiryRow, type QuotationRow } from "@/lib/admin";
import { quoteTotal, rand } from "@/lib/money";
import { requireUser } from "@/lib/server/auth";
import { all, one } from "@/lib/server/db";
import { addNote, deleteCustomer, saveQuotation, setStatus } from "../../../actions";

export const metadata = { title: "Enquiry" };
export default async function EnquiryPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const e = one<EnquiryRow>("SELECT * FROM enquiries WHERE id = ?", Number((await params).id) || 0);
  if (!e) notFound();
  const files = all<{ id: number; stored_name: string; original_name: string; size: number }>("SELECT * FROM enquiry_files WHERE enquiry_id = ?", e.id);
  const notes = all<{ id: number; author: string; body: string; created_at: string }>("SELECT * FROM enquiry_notes WHERE enquiry_id = ? ORDER BY id DESC", e.id);
  const quotes = all<QuotationRow>("SELECT * FROM quotations WHERE enquiry_id = ? ORDER BY id DESC", e.id);
  const others = all<{ id: number; reference: string }>("SELECT id, reference FROM enquiries WHERE customer_id = ? AND id <> ? ORDER BY id DESC", e.customer_id, e.id);
  const greeting = `Hello ${e.name}, this is Team Edlick about your request ${e.reference}.`;
  return (
    <>
      <div className="ahead"><div><p><Link href="/admin/enquiries">Enquiries</Link> / {e.reference}</p><h1>{e.name}</h1></div><span className={`tag ${e.status}`}>{statuses[e.status]}</span></div>
      <div className="acols">
        <div>
          <section className="panel"><h2>{e.kind === "career" ? "Job application" : "Request"}</h2>
            <dl className="facts">
              <div><dt>Received</dt><dd>{when(e.created_at)}</dd></div>
              {e.service && <div><dt>{e.kind === "career" ? "Trade" : "Service"}</dt><dd>{e.service}</dd></div>}
              {e.location && <div><dt>Location</dt><dd>{e.location}</dd></div>}
              {e.budget && <div><dt>Budget</dt><dd>{e.budget}</dd></div>}
              {others.length > 0 && <div><dt>Also sent</dt><dd>{others.map((o) => <span key={o.id}><Link href={`/admin/enquiries/${o.id}`}>{o.reference}</Link> </span>)}</dd></div>}
            </dl>
            <p className="pre">{e.message}</p>
            {files.length > 0 && <><h3>Files</h3><p className="muted">Files come from the public. Open them only if you expect them.</p><ul className="ticks">{files.map((f) => <li key={f.id}><a href={`/admin/files/${f.stored_name}`}>{f.original_name}</a> ({Math.ceil(f.size / 1024)} KB)</li>)}</ul></>}
          </section>
          <form className="panel" action={addNote}><h2>Notes for the team</h2><input type="hidden" name="id" value={e.id} />
            <div className="field"><label htmlFor="body">Add a note</label><textarea id="body" name="body" required style={{ minHeight: 84 }} /></div><button className="btn small">Add note</button>
            {notes.map((n) => <div key={n.id}><p className="muted">{n.author}, {when(n.created_at)}</p><p className="pre">{n.body}</p></div>)}
          </form>
        </div>
        <div>
          <section className="panel"><h2>Reply</h2>
            <p>{e.phone}<br />{e.email}</p>
            <div className="btns"><a className="btn small" href={`tel:${e.phone.replace(/[^\d+]/g, "")}`}>Call</a><a className="btn line small" href={`https://wa.me/${whatsappNumber(e.phone)}?text=${encodeURIComponent(greeting)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a><a className="btn line small" href={`mailto:${encodeURIComponent(e.email)}?subject=${encodeURIComponent(`Your request ${e.reference}`)}&body=${encodeURIComponent(greeting)}`}>Email</a></div>
          </section>
          <form className="panel" action={setStatus}><h2>Status</h2><input type="hidden" name="id" value={e.id} />
            <div className="field"><label htmlFor="status">Where is this now?</label><select key={e.status} id="status" name="status" defaultValue={e.status}>{Object.entries(statuses).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div><button className="btn small">Update status</button>
          </form>
          {e.kind === "quote" && <section className="panel"><h2>Quotations</h2>
            {quotes.map((q) => <p key={q.id}><Link href={`/admin/quotations/${q.id}`}>{q.number}</Link> {rand(quoteTotal(JSON.parse(q.items)))} <span className={`tag ${q.status}`}>{quoteStatuses[q.status]}</span></p>)}
            <details><summary>New quotation</summary>
              <ActionForm action={saveQuotation} label="Create draft" className="flow"><input type="hidden" name="enquiry_id" value={e.id} />
                <div className="field"><label htmlFor="title">Title</label><input id="title" name="title" maxLength={160} defaultValue={[e.service, e.location].filter(Boolean).join(", ")} /></div>
                <div className="field"><label htmlFor="items">Lines</label><small id="items-hint">One per line: description | quantity | unit price in rand</small><textarea id="items" name="items" aria-describedby="items-hint" /></div>
                <div className="field"><label htmlFor="notes">Assumptions and exclusions</label><textarea id="notes" name="notes" /></div>
                <div className="field"><label htmlFor="valid_until">Valid until</label><input id="valid_until" name="valid_until" type="date" /></div>
              </ActionForm></details>
          </section>}
          {user.role === "admin" && <section className="panel"><details><summary className="danger">Delete this customer</summary>
            <ActionForm action={deleteCustomer} label="Delete permanently" className="flow"><input type="hidden" name="id" value={e.customer_id} />
              <p>This removes {e.name} and all of their enquiries, files, notes and quotations. It cannot be undone.</p>
              <div className="field"><label htmlFor="confirm">Type the email address on the customer record to confirm</label><input id="confirm" name="confirm" autoComplete="off" /></div>
            </ActionForm></details></section>}
        </div>
      </div>
    </>
  );
}
