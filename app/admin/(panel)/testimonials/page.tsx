import { ActionForm } from "@/components/admin/ActionForm";
import { requireUser } from "@/lib/server/auth";
import { all } from "@/lib/server/db";
import { deleteTestimonial, saveTestimonial, toggleTestimonial } from "../../actions";

export const metadata = { title: "Testimonials" };
export default async function Testimonials() {
  await requireUser();
  const rows = all<{ id: number; quote: string; byline: string; source: string; published: number }>("SELECT * FROM testimonials ORDER BY id DESC");
  return (
    <>
      <h1>Testimonials</h1>
      <div className="acols">
        <section className="panel"><h2>Client words</h2>
          {rows.length ? rows.map((t) => <div key={t.id} className="note flow"><p>{t.quote}</p><p className="muted">{t.byline}. Source: {t.source}</p><div className="btns"><span className={`tag ${t.published ? "on" : ""}`}>{t.published ? "Shown" : "Hidden"}</span>
            <form action={toggleTestimonial}><input type="hidden" name="id" value={t.id} /><button className="btn small">{t.published ? "Hide" : "Publish"}</button></form><form action={deleteTestimonial}><input type="hidden" name="id" value={t.id} /><button className="btn line small">Delete</button></form></div></div>) : <p className="muted">The homepage shows no testimonials section until you publish one.</p>}
        </section>
        <ActionForm action={saveTestimonial} label="Add testimonial" reset><h2>Add one</h2>
          <div className="field"><label htmlFor="quote">The client&apos;s own words</label><textarea id="quote" name="quote" maxLength={1200} /></div>
          <div className="field"><label htmlFor="byline">Name to show</label><input id="byline" name="byline" maxLength={120} placeholder="First name and suburb" /></div>
          <div className="field"><label htmlFor="source">Where it came from (not shown)</label><input id="source" name="source" maxLength={300} /></div>
          <label className="check"><input type="checkbox" name="permission" /><span>The client agreed that we may publish this.</span></label></ActionForm>
      </div>
    </>
  );
}
