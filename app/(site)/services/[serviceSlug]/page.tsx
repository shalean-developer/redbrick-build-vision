import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Faqs } from "@/components/Faqs";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { ProjectCard } from "@/components/ProjectCard";
import { QuoteBand } from "@/components/QuoteBand";
import { blogPosts } from "@/lib/blog";
import { areas } from "@/lib/locations";
import { serviceImage, serviceShareImage } from "@/lib/projects";
import { getService, process, services, sharedFaqs } from "@/lib/services";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { getProjects } from "@/lib/server/content";
import { whatsappUrl } from "@/lib/site";

export const revalidate = 3600;
export const dynamicParams = false;
type Props = { params: Promise<{ serviceSlug: string }> };
export const generateStaticParams = () => services.map((s) => ({ serviceSlug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).serviceSlug);
  return s ? pageMetadata(`/services/${s.slug}`, s.title, s.summary, { keywords: s.keywords, image: serviceShareImage(s.slug) }) : {};
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).serviceSlug);
  if (!s) notFound();
  const work = getProjects();
  // Work for this service first, then trades that are often part of the same job.
  const projects = [s.slug, ...s.related].flatMap((slug) => work.filter((p) => p.service === slug)).slice(0, 3);
  const faqs = [...s.faqs, ...sharedFaqs];
  const guides = s.guides.map((g) => blogPosts.find((p) => p.slug === g)).filter((p) => p !== undefined);
  const places = areas.filter((a) => a.jobs.some((j) => j.service === s.slug));
  return (
    <>
      <JsonLd data={serviceSchema(s)} /><JsonLd data={faqSchema(faqs)} />
      <PageHead title={s.heading} lead={s.summary} image={serviceImage(s.slug)} trail={[{ name: "Services", path: "/services" }, { name: s.name, path: `/services/${s.slug}` }]}>
        <div className="btns">
          <Link className="btn" href={`/contact?service=${encodeURIComponent(s.name)}#quote`}>Request a quote</Link>
          <a className="btn line" href={whatsappUrl(s.name.toLowerCase())} target="_blank" rel="noopener noreferrer"><MessageCircle className="icon" aria-hidden />WhatsApp</a>
        </div>
      </PageHead>
      <section className="band"><div className="wrap split start">
        <div className="flow"><h2>What we do</h2><ul className="ticks">{s.scope.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div className="flow"><h2>What you gain</h2><ul className="ticks">{s.benefits.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </div></section>
      <section className="band stone"><div className="wrap"><div className="head"><h2>The work in more detail</h2></div><div className="reasons">{s.topics.map((x) => <div key={x.heading}><h3>{x.heading}</h3><p>{x.text}</p></div>)}</div></div></section>
      <section className="band"><div className="wrap split start">
        <div className="flow"><h2>What affects the price</h2><p>{s.pricing}</p><p className="muted">This is guidance, not a quotation. We confirm the price once we understand the site and the scope.</p></div>
        <div className="flow"><h2>Settle this first</h2><p>{s.materials}</p>{guides.length > 0 && <div className="links">{guides.map((g) => <Link key={g.slug} href={`/blog/${g.slug}`}>{g.title}<ArrowRight className="icon" aria-hidden /></Link>)}</div>}</div>
      </div></section>
      <section className="band stone"><div className="wrap">
        <div className="head"><h2>{s.name} and related work from our sites</h2></div>
        <div className="projects three">{projects.map((p) => <ProjectCard key={p.slug} project={p} />)}</div>
      </div></section>
      <section className="band"><div className="wrap">
        <div className="head"><h2>{s.name} around Cape Town</h2><p className="lead">Ground, weather and building rules differ by area. See what we look at in each.</p></div>
        <div className="links areas-for">{places.map((a) => <Link key={a.slug} href={`/locations/${a.slug}`}><span>{a.name}<small>{a.jobs.find((j) => j.service === s.slug)!.why}</small></span><ArrowRight className="icon" aria-hidden /></Link>)}</div>
        <p className="more"><Link href="/locations">See all areas</Link></p>
      </div></section>
      <section className="band stone"><div className="wrap"><div className="head"><h2>How we work</h2></div><ol className="steps">{process.map((x) => <li key={x.title}><h3>{x.title}</h3><p>{x.body}</p></li>)}</ol></div></section>
      <section className="band"><div className="wrap split r start">
        <div className="flow"><h2>{s.name} questions</h2><p className="muted">Often planned with:</p><div className="links">{s.related.map((r) => <Link key={r} href={`/services/${r}`}>{getService(r)!.name}<ArrowRight className="icon" aria-hidden /></Link>)}</div></div>
        <Faqs items={faqs} />
      </div></section>
      <QuoteBand title={`Get a quote for ${s.name.toLowerCase()}`} service={s.name} about={s.name.toLowerCase()} />
    </>
  );
}
