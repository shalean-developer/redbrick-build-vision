import Link from "next/link";
import { ActionForm } from "@/components/admin/ActionForm";
import { ProjectFields } from "@/components/admin/ProjectFields";
import type { ProjectRow } from "@/lib/admin";
import { portfolio } from "@/lib/projects";
import { getService } from "@/lib/services";
import { requireUser } from "@/lib/server/auth";
import { all } from "@/lib/server/db";
import { saveProject } from "../../actions";

export const metadata = { title: "Projects" };
export default async function Projects() {
  await requireUser();
  const rows = all<ProjectRow & { photos: number }>("SELECT p.*, (SELECT COUNT(*) FROM project_images i WHERE i.project_id = p.id) AS photos FROM projects p ORDER BY p.id DESC");
  return (
    <>
      <h1>Projects</h1>
      <div className="acols">
        <section className="panel"><h2>Added here</h2>
          {rows.length ? <table className="table stack"><thead><tr><th>Title</th><th>Service</th><th className="num">Photos</th><th>Website</th></tr></thead><tbody>{rows.map((p) => <tr key={p.id}><td data-l="Title"><Link href={`/admin/projects/${p.id}`}>{p.title}</Link></td><td data-l="Service">{getService(p.service)?.name}</td><td data-l="Photos" className="num">{p.photos}</td><td data-l="Website"><span className={`tag ${p.published ? "on" : ""}`}>{p.published ? "Shown" : "Hidden"}</span></td></tr>)}</tbody></table> : <p className="muted">No projects added yet. Start with the form on this page, then add photos.</p>}
          <p className="muted">The website also shows the {portfolio.length} original portfolio projects. Those are part of the website&apos;s code.</p>
        </section>
        <ActionForm action={saveProject} label="Save and add photos"><h2>New project</h2><ProjectFields /></ActionForm>
      </div>
    </>
  );
}
