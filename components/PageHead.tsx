import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { crumbSchema } from "@/lib/schema";
import type { ProjectImage } from "@/lib/projects";

type Crumb = { name: string; path: string };

export function Crumbs({ trail }: { trail: Crumb[] }) {
  const full = [{ name: "Home", path: "/" }, ...trail];
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <JsonLd data={crumbSchema(full)} />
      <ol>{full.map((c, i) => <li key={c.path}>{i < full.length - 1 ? <Link href={c.path}>{c.name}</Link> : <span className="here" aria-current="page">{c.name}</span>}</li>)}</ol>
    </nav>
  );
}

export function PageHead({ title, lead, trail, image, children }: { title: string; lead: string; trail: Crumb[]; image?: ProjectImage; children?: React.ReactNode }) {
  return (
    <section className="phead dark">
      <div className="wrap">
        <Crumbs trail={trail} />
        <div className={image ? "split" : undefined}>
          <div><h1>{title}</h1><p className="lead">{lead}</p>{children}</div>
          {image && <Image className="photo" src={image.src} alt={image.alt} sizes="(min-width: 900px) 46vw, 92vw" priority fetchPriority="high" />}
        </div>
      </div>
    </section>
  );
}
