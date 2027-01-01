import Link from "next/link";
import { notFound } from "next/navigation";
import { ActionForm } from "@/components/admin/ActionForm";
import { ProjectFields } from "@/components/admin/ProjectFields";
import type { ProjectRow } from "@/lib/admin";
import { requireUser } from "@/lib/server/auth";
import { all, one } from "@/lib/server/db";
import { addProjectImages, deleteProject, deleteProjectImage, saveProject } from "../../../actions";

export const metadata = { title: "Project" };
export default async function ProjectEdit({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const p = one<ProjectRow>("SELECT * FROM projects WHERE id = ?", Number((await params).id) || 0);
  if (!p) notFound();
  const images = all<{ id: number; stored_name: string; alt: string }>("SELECT * FROM project_images WHERE project_id = ? ORDER BY position, id", p.id);
  return (
    <>
      <div className="ahead"><div><p><Link href="/admin/projects">Projects</Link></p><h1>{p.title}</h1></div>{p.published === 1 && <Link className="btn line small" href={`/projects/${p.slug}`}>View on website</Link>}</div>
      <div className="acols">
        <ActionForm action={saveProject} label="Save project"><h2>Details</h2><ProjectFields p={p} /></ActionForm>
        <div>
          <section className="panel"><h2>Photos</h2>
            {images.length > 0 ? <div className="thumbs">{images.map((i) => <figure key={i.id}>
              {/* A plain image, because this address needs the staff cookie */}
              <img src={`/admin/files/${i.stored_name}`} alt={i.alt} /><form action={deleteProjectImage}><input type="hidden" name="id" value={i.id} /><button className="btn line small" aria-label={`Remove photo: ${i.alt}`}>Remove</button></form></figure>)}</div> : <p className="muted">Add a photo before you publish. The first one is the cover.</p>}
            <ActionForm action={addProjectImages} label="Add photos" busy="Uploading…" className="flow" reset><input type="hidden" name="id" value={p.id} />
              <div className="field"><label htmlFor="photos">Choose photos</label><small id="ph">Up to 5 at a time, 8 MB each. Location details stored in the photo are removed.</small><input id="photos" name="photos" type="file" multiple accept="image/jpeg,image/png,image/webp" aria-describedby="ph" /></div>
              <div className="field"><label htmlFor="alt">What do they show?</label><input id="alt" name="alt" maxLength={200} placeholder="Finished bathroom with grey wall tiles" /></div></ActionForm>
          </section>
          {user.role === "admin" && <form className="panel" action={deleteProject}><h2>Delete</h2><input type="hidden" name="id" value={p.id} /><label className="check"><input type="checkbox" name="sure" required /><span>Delete this project and its photos permanently</span></label><button className="btn line small">Delete project</button></form>}
        </div>
      </div>
    </>
  );
}
