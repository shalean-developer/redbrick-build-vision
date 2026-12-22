import { Fragment } from "react";
import Link from "next/link";
import type { BlogPost } from "@/lib/blog";

/** Turns [words](/path) into links. */
const rich = (text: string) => text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
  const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
  return <Fragment key={i}>{link ? <Link href={link[2]}>{link[1]}</Link> : part}</Fragment>;
});

export function Guide({ post }: { post: BlogPost }) {
  return (
    <div className="article">
      <aside><h2 className="short">The short answer</h2><p>{post.answer}</p></aside>
      {post.sections.map((s) => {
        const List = s.ordered ? "ol" : "ul";
        return (
          <Fragment key={s.heading}>
            <h2>{s.heading}</h2>
            {s.text?.map((t) => <p key={t}>{rich(t)}</p>)}
            {s.list && <List>{s.list.map((t) => <li key={t}>{rich(t)}</li>)}</List>}
          </Fragment>
        );
      })}
    </div>
  );
}
