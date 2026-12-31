import Link from "next/link";
import { ActionForm } from "@/components/admin/ActionForm";
import { PostFields } from "@/components/admin/PostFields";
import { day } from "@/lib/admin";
import { ideas, nextSlot, postAlert, postStatuses, starters, type PostRow } from "@/lib/posts";
import { requireUser } from "@/lib/server/auth";
import { getProjects } from "@/lib/server/content";
import { all } from "@/lib/server/db";
import { planIdeas, savePost } from "../../actions";

export const metadata = { title: "Google posts" };
export default async function Posts() {
  await requireUser();
  const rows = all<PostRow>("SELECT * FROM google_posts ORDER BY planned_for, id");
  const plan = rows.filter((p) => p.status !== "posted"), posted = rows.filter((p) => p.status === "posted").sort((a, b) => b.posted_on.localeCompare(a.posted_on));
  const used = new Set(rows.map((p) => p.idea)), left = ideas(getProjects()).filter((i) => !used.has(i.key)), first = starters.filter((s) => !used.has(s.key)).length;
  return (
    <>
      <div className="ahead"><h1>Google posts</h1><a className="btn line small" href="https://business.google.com/" target="_blank" rel="noreferrer">Open Google Business Profile</a></div>
      <p>Plan your posts here, then put each one on Google yourself. This page does not send anything to Google.</p>
      <div className="acols">
        <div>
          <section className="panel"><h2>Plan</h2>
            {plan.length ? <table className="table stack"><thead><tr><th>Post on</th><th>Topic</th><th>Status</th><th>To do</th></tr></thead><tbody>{plan.map((p) => <tr key={p.id}><td data-l="Post on">{day(p.planned_for)}</td><td data-l="Topic"><Link href={`/admin/posts/${p.id}`}>{p.topic}</Link></td><td data-l="Status"><span className={`tag ${p.status}`}>{postStatuses[p.status]}</span></td><td data-l="To do">{postAlert(p) && <strong className="danger">{postAlert(p)}</strong>}</td></tr>)}</tbody></table> : <p className="muted">Nothing is planned. Add an idea below, or write your own post.</p>}
          </section>
          {left.length > 0 && <section className="panel"><h2>Topic ideas</h2>
            <p className="muted">Each idea comes with text, a photo and a link that you can change. It goes on the next free Tuesday. Projects you publish in the dashboard appear here too.</p>
            {first > 1 && <form action={planIdeas}><button className="btn small">Plan the first {first}, one a week</button></form>}
            <ul className="ideas">{left.map((i) => <li key={i.key}><span>{i.topic}</span><form action={planIdeas}><input type="hidden" name="key" value={i.key} /><button className="btn line small" aria-label={`Add to plan: ${i.topic}`}>Add to plan</button></form></li>)}</ul>
          </section>}
          {posted.length > 0 && <section className="panel"><h2>Posted on Google</h2>
            <table className="table stack"><thead><tr><th>Marked as posted</th><th>Topic</th></tr></thead><tbody>{posted.map((p) => <tr key={p.id}><td data-l="Posted">{day(p.posted_on)}</td><td data-l="Topic"><Link href={`/admin/posts/${p.id}`}>{p.topic}</Link></td></tr>)}</tbody></table>
          </section>}
        </div>
        <ActionForm action={savePost} label="Save and add a photo"><h2>Write your own</h2><PostFields date={nextSlot(rows.map((p) => p.planned_for))} /></ActionForm>
      </div>
    </>
  );
}
