import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Crumbs } from "@/components/PageHead";
import { ProjectCard, stageLabel } from "@/components/ProjectCard";
import { QuoteBand } from "@/components/QuoteBand";
import { areas } from "@/lib/locations";
import { shareImage } from "@/lib/projects";
import { getService } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";
import { getProjects } from "@/lib/server/content";

export const revalidate = 3600;
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => getProjects().map((p) => ({ slug: p.slug }));
const find = async (params: Props["params"]) => { const { slug } = await params; return getProjects().find((p) => p.slug === slug); };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await find(params);
  if (!p) return {};
  const image = p.images[0].src;
  const end = ` ${getService(p.service)!.name} work by Team Edlick, ${[p.location || "Cape Town", p.year].filter(Boolean).join(", ")}.`;
  const intro = p.description || `${p.title}.`;
  const description = intro.length + end.length <= 160 ? intro + end : intro;
  const placed = `${p.title}, ${p.location} | Team Edlick`;
  return pageMetadata(`/projects/${p.slug}`, p.year && placed.length <= 65 ? placed : `${p.title} | Team Edlick Projects`, description, { image: shareImage(p.slug) ?? (typeof image === "string" ? image : image.src) });
}

export default async function ProjectPage({ params }: Props) {
  const p = await find(params);
  if (!p) notFound();
  const service = getService(p.service)!;
  const place = areas.find((a) => a.name === p.location);
  const others = getProjects().filter((x) => x.slug !== p.slug).sort((a, b) => Number(b.service === p.service) - Number(a.service === p.service)).slice(0, 3);
  return (
    <>
      <section className="band" style={{ paddingTop: "clamp(26px, 3vw, 44px)" }}><div className="wrap">
        <Crumbs trail={[{ name: "Projects", path: "/projects" }, { name: p.title, path: `/projects/${p.slug}` }]} />
        <div className="split l start">
          <div className="gallery">{p.images.map((i, n) => <Image key={n} src={i.src} alt={i.alt} width={i.width} height={i.height} sizes="(min-width: 900px) 55vw, 92vw" priority={n === 0} fetchPriority={n === 0 ? "high" : undefined} />)}</div>
          <div className="flow stay">
            <h1 style={{ fontSize: "clamp(1.9rem, 1.4rem + 1.8vw, 2.9rem)" }}>{p.title}</h1>
            {p.description && <p className="lead">{p.description}</p>}
            <dl className="facts">
              <div><dt>Service</dt><dd><Link href={`/services/${service.slug}`}>{service.name}</Link></dd></div>
              {p.location && <div><dt>Location</dt><dd>{place ? <Link href={`/locations/${place.slug}`}>{p.location}</Link> : p.location}</dd></div>}
              {p.year && <div><dt>Year</dt><dd>{p.year}</dd></div>}
              {p.stage && <div><dt>Status</dt><dd>{stageLabel[p.stage]}</dd></div>}
              {p.completedOn && <div><dt>Completed</dt><dd>{new Date(p.completedOn).toLocaleDateString("en-ZA", { month: "long", year: "numeric", timeZone: "UTC" })}</dd></div>}
            </dl>
            {p.scope.length > 0 && <><h2 style={{ fontSize: "1.3rem" }}>Work shown</h2><ul className="ticks">{p.scope.map((x) => <li key={x}>{x}</li>)}</ul></>}
            <Link className="btn" href={`/contact?service=${encodeURIComponent(service.name)}#quote`}>Ask about similar work</Link>
          </div>
        </div>
      </div></section>
      <section className="band stone"><div className="wrap"><div className="head"><h2>More of our work</h2></div><div className="projects three">{others.map((x) => <ProjectCard key={x.slug} project={x} />)}</div></div></section>
      <QuoteBand service={service.name} about={service.name.toLowerCase()} />
    </>
  );
}
