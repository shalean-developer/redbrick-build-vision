import { services } from "@/lib/services";
import type { ProjectRow } from "@/lib/admin";

export function ProjectFields({ p }: { p?: ProjectRow }) {
  return (
    <>
      {p && <input type="hidden" name="id" value={p.id} />}
      <div className="field"><label htmlFor="title">Title</label><input id="title" name="title" maxLength={120} defaultValue={p?.title} required /></div>
      <div className="pair">
        <div className="field"><label htmlFor="service">Service</label><select id="service" name="service" defaultValue={p?.service ?? ""} required><option value="" disabled>Choose</option>{services.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}</select></div>
        <div className="field"><label htmlFor="location">Suburb</label><input id="location" name="location" maxLength={120} defaultValue={p?.location} /></div>
        <div className="field"><label htmlFor="stage">Status</label><select id="stage" name="stage" defaultValue={p?.stage ?? ""}><option value="">Do not show</option><option value="in-progress">In progress</option><option value="completed">Completed</option></select></div>
        <div className="field"><label htmlFor="completed_on">Completed on</label><input id="completed_on" name="completed_on" type="date" defaultValue={p?.completed_on} /></div>
      </div>
      <div className="field"><label htmlFor="description">Description</label><textarea id="description" name="description" defaultValue={p?.description} /></div>
      <div className="field"><label htmlFor="scope">Work done</label><small id="scope-hint">One item per line.</small><textarea id="scope" name="scope" aria-describedby="scope-hint" defaultValue={p?.scope} /></div>
      <label className="check"><input type="checkbox" name="verified" defaultChecked={p?.verified === 1} /><span>This is our own work, and the owner agrees that we may show it.</span></label>
      {p && <label className="check"><input type="checkbox" name="published" defaultChecked={p.published === 1} /><span>Show on the website</span></label>}
    </>
  );
}
