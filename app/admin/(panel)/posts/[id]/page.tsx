import Link from "next/link";
import { notFound } from "next/navigation";
import { ActionForm } from "@/components/admin/ActionForm";
import { CopyButton } from "@/components/admin/CopyButton";
import { PostFields } from "@/components/admin/PostFields";
import { day } from "@/lib/admin";
import { hasContactDetails, postAlert, postButtons, postPhoto, postStatuses, type PostRow, type PostStatus } from "@/lib/posts";
import { portfolio } from "@/lib/projects";
import { requireUser } from "@/lib/server/auth";
import { one } from "@/lib/server/db";
import { deletePost, savePost, setPostPhoto, setPostStatus } from "../../../actions";

export const metadata = { title: "Google post" };
export default async function PostEdit({ params }: { params: Promise<{ id: string }> }) {
  await requireUser();
  const p = one<PostRow>("SELECT * FROM google_posts WHERE id = ?", Number((await params).id) || 0);
  if (!p) notFound();
  const photo = postPhoto(p), alert = postAlert(p);
  const mark = (status: PostStatus, label: string, main = false) => <ActionForm key={status} action={setPostStatus} label={label} className="flow" buttonClass={`btn small ${main ? "" : "line"}`}><input type="hidden" name="id" value={p.id} /><input type="hidden" name="status" value={status} /></ActionForm>;
  return (
    <>
      <div className="ahead"><div><p><Link href="/admin/posts">Google posts</Link></p><h1>{p.topic}</h1></div><span className={`tag ${p.status}`}>{postStatuses[p.status]}</span></div>
      <p>{p.status === "posted" ? `Marked as posted on ${day(p.posted_on)}.` : `Planned for ${day(p.planned_for)}.`} {alert && <strong className="danger">{alert}.</strong>}</p>
      <div className="acols even">
        <ActionForm action={savePost} label="Save post"><h2>Write</h2><PostFields p={p} /></ActionForm>
        <div>
          <section className="panel"><h2>Put it on Google</h2>
            {!p.body ? <p className="muted">Write and save the text first.</p> : <>
              {hasContactDetails(p.body) && <p className="alert">The text seems to hold a phone number or email address. Google may refuse it.</p>}
              <ol className="google-steps">
                <li><p>Open your profile on Google, then choose Posts and Add post.</p><a className="btn line small" href="https://business.google.com/" target="_blank" rel="noreferrer">Open Google Business Profile</a></li>
                <li><p>Copy the saved text and paste it there.</p><div className="pre" tabIndex={0} role="region" aria-label="Saved text">{p.body}</div><CopyButton text={p.body} label="Copy text" /></li>
                {photo && <li><p>Download the photo and add it.</p>{/* A plain image, because uploaded photos need the staff cookie */}<img src={photo.src} alt={photo.alt} /><a className="btn small" href={photo.src} download={`google-post-${p.id}.jpg`}>Download photo</a></li>}
                {p.button && <li><p>Add the button “{postButtons[p.button]}”{p.button === "call" ? ". It uses the number on your profile." : " with this link."}</p>{p.button !== "call" && <><div className="pre">{p.link}</div><CopyButton text={p.link} label="Copy link" /></>}</li>}
                <li><p>Post it now, or turn on “Schedule this post” in Google and choose {day(p.planned_for)}. Then record here what you did.</p>
                  <div className="btns">{p.status !== "posted" && mark("posted", "I posted it on Google", true)}{p.status !== "scheduled" && p.status !== "posted" && mark("scheduled", "I scheduled it on Google")}</div></li>
              </ol></>}
            <div className="btns">{p.status === "draft" && p.body && mark("ready", "Mark as ready to post")}{p.status !== "draft" && mark("draft", "Change back to draft")}</div>
          </section>
          <ActionForm action={setPostPhoto} label="Use this photo" busy="Uploading…" reset><h2>{photo ? "Change the photo" : "Add a photo"}</h2><input type="hidden" name="id" value={p.id} />
            <div className="field"><label htmlFor="photo">Upload your own</label><small id="ph">JPG, PNG or WebP, up to 8 MB. Location details stored in the photo are removed.</small><input id="photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp" aria-describedby="ph" /></div>
            <div className="field"><label htmlFor="website_photo">Or use one from the website</label><select id="website_photo" name="website_photo" defaultValue=""><option value="">Choose</option>{portfolio.map((x) => <option key={x.slug} value={x.slug}>{x.title}, {x.location}</option>)}</select></div></ActionForm>
          <form className="panel" action={deletePost}><h2>Delete</h2><input type="hidden" name="id" value={p.id} /><label className="check"><input type="checkbox" name="sure" required /><span>Delete this post from the plan. It stays on Google if you posted it.</span></label><button className="btn line small">Delete post</button></form>
        </div>
      </div>
    </>
  );
}
