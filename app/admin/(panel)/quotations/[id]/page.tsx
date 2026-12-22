import Link from "next/link";
import { notFound } from "next/navigation";
import { ActionForm } from "@/components/admin/ActionForm";
import { PrintButton } from "@/components/admin/PrintButton";
import { day, quoteStatuses, type EnquiryRow, type QuotationRow } from "@/lib/admin";
import { formatItems, lineTotal, quoteTotal, rand, type QuoteItem } from "@/lib/money";
import { requireUser } from "@/lib/server/auth";
import { one } from "@/lib/server/db";
import { businessAddress, legalName, primaryPhoneDisplay, siteName, vatNote } from "@/lib/site";
import { emailQuotation, saveQuotation, setQuoteStatus } from "../../../actions";

export const metadata = { title: "Quotation" };
export default async function QuotationPage({ params }: { params: Promise<{ id: string }> }) {
  await requireUser();
  const q = one<QuotationRow>("SELECT * FROM quotations WHERE id = ?", Number((await params).id) || 0);
  if (!q) notFound();
  const e = one<EnquiryRow>("SELECT * FROM enquiries WHERE id = ?", q.enquiry_id)!;
  const items = JSON.parse(q.items) as QuoteItem[];
  return (
    <>
      <div className="ahead no-print"><div><p><Link href="/admin/quotations">Quotations</Link> / <Link href={`/admin/enquiries/${e.id}`}>{e.reference}</Link></p><h1>{q.number}</h1></div><span className={`tag ${q.status}`}>{quoteStatuses[q.status]}</span></div>
      <div className="acols">
        <article className="quote-sheet">
          <div className="ahead"><div><h2>{siteName}</h2><p className="muted">{legalName}<br />{businessAddress.displayLines.join(", ")}<br />{primaryPhoneDisplay}</p></div><div><strong>Quotation {q.number}</strong><br />{day(q.created_at)}{q.valid_until && <><br />Valid until {day(q.valid_until)}</>}</div></div>
          <div><p className="muted">Prepared for</p><p>{e.name}<br />{e.location}</p></div>
          <h3>{q.title}</h3>
          <div><table className="table quote-lines"><thead><tr><th>Description</th><th className="num">Qty</th><th className="num">Unit price</th><th className="num">Amount</th></tr></thead><tbody>
            {items.map((i, n) => <tr key={n}><td>{i.description}</td><td className="num">{i.quantity}</td><td className="num">{rand(i.price)}</td><td className="num">{rand(lineTotal(i))}</td></tr>)}
            <tr><th colSpan={3}>Total</th><th className="num">{rand(quoteTotal(items))}</th></tr>
          </tbody></table><p className="muted">{vatNote}</p></div>
          {q.notes && <div><h3>Assumptions and exclusions</h3><p className="pre">{q.notes}</p></div>}
        </article>
        <div className="no-print">
          <section className="panel"><h2>Send it</h2><PrintButton />
            <ActionForm action={emailQuotation} label={`Email to ${e.email}`} busy="Sending…" className="flow"><input type="hidden" name="id" value={q.id} /></ActionForm>
          </section>
          <form className="panel" action={setQuoteStatus}><h2>Status</h2><input type="hidden" name="id" value={q.id} /><div className="field"><label htmlFor="status">Customer&apos;s answer</label><select key={q.status} id="status" name="status" defaultValue={q.status}>{Object.entries(quoteStatuses).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div><button className="btn small">Update status</button></form>
          {q.status === "draft" && <ActionForm action={saveQuotation} label="Save changes"><h2>Edit draft</h2><input type="hidden" name="id" value={q.id} />
            <div className="field"><label htmlFor="title">Title</label><input id="title" name="title" defaultValue={q.title} /></div>
            <div className="field"><label htmlFor="items">Lines</label><small id="ih">description | quantity | unit price in rand</small><textarea id="items" name="items" aria-describedby="ih" defaultValue={formatItems(items)} /></div>
            <div className="field"><label htmlFor="notes">Assumptions and exclusions</label><textarea id="notes" name="notes" defaultValue={q.notes} /></div>
            <div className="field"><label htmlFor="valid_until">Valid until</label><input id="valid_until" name="valid_until" type="date" defaultValue={q.valid_until} /></div>
          </ActionForm>}
          <p className="muted">Quotations say that Team Edlick is not VAT-registered. If that changes, a VAT line must be added before you send another one.</p>
        </div>
      </div>
    </>
  );
}
