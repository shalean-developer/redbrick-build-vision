import { maxPostLength, postButtons, type PostRow } from "@/lib/posts";

export function PostFields({ p, date }: { p?: PostRow; date?: string }) {
  return (
    <>
      {p && <input type="hidden" name="id" value={p.id} />}
      <div className="field"><label htmlFor="topic">Topic</label><small id="topic-hint">Only for this plan. Google shows the text.</small><input id="topic" name="topic" maxLength={120} defaultValue={p?.topic} aria-describedby="topic-hint" required /></div>
      <div className="field"><label htmlFor="body">Text of the post</label><small id="body-hint">Up to {maxPostLength} characters. Leave out phone numbers, because Google may refuse them. Use the Call now button.</small><textarea id="body" name="body" rows={p ? 16 : 6} maxLength={maxPostLength} defaultValue={p?.body} aria-describedby="body-hint" /></div>
      <div className="pair">
        <div className="field"><label htmlFor="button">Button</label><select id="button" name="button" defaultValue={p?.button ?? ""}>{Object.entries(postButtons).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
        <div className="field"><label htmlFor="planned_for">Post on</label><input id="planned_for" name="planned_for" type="date" defaultValue={p?.planned_for ?? date} required /></div>
      </div>
      <div className="field"><label htmlFor="link">Link for the button</label><input id="link" name="link" type="url" maxLength={500} defaultValue={p?.link} placeholder="https://teamedlick.co.za/…" /></div>
    </>
  );
}
