import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Faqs } from "./Faqs";
import { JsonLd } from "./JsonLd";
import { PageHead } from "./PageHead";
import { ProjectCard } from "./ProjectCard";
import { QuoteBand } from "./QuoteBand";
import { serviceImage } from "@/lib/projects";
import { faqSchema } from "@/lib/schema";
import { pageUrl } from "@/lib/seo";
import { getProjects } from "@/lib/server/content";
import { getService, services, type Faq } from "@/lib/services";
import { siteOrigin } from "@/lib/site";

type Props = {
  name: string; path: string; heading: string; lead: string; photo: string; localTitle: string; local: string; factors: string[];
  jobs?: { service: string; why: string }[]; faqs?: Faq[]; nearby: React.ReactNode;
};

/** Shared layout for the Cape Town page and every area page. */
export function LocationPage({ name, path, heading, lead, photo, localTitle, local, factors, jobs, faqs, nearby }: Props) {
  const place = name.startsWith("Cape Town") ? `${name}, Western Cape` : `${name}, Cape Town, Western Cape`;
  const all = getProjects();
  // Work done in this area comes first, then work for the services this page is about.
  const here = all.filter((p) => p.location === name).slice(0, 3);
  const wanted = jobs?.map((j) => j.service) ?? [];
  const projects = [...here, ...wanted.flatMap((s) => all.filter((p) => p.service === s).slice(0, 1)), ...all].filter((p, i, list) => list.indexOf(p) === i).slice(0, 3);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: `Construction services in ${name}`, serviceType: services.map((s) => s.name), description: lead, url: pageUrl(path), provider: { "@id": `${siteOrigin}/#organization` }, areaServed: { "@type": "Place", name: place } }} />
      <PageHead title={heading} lead={lead} image={serviceImage(photo)} trail={[{ name: "Areas", path: "/locations" }, { name, path }]}>
        <div className="btns"><Link className="btn" href="/contact#quote">Request a quote</Link></div>
      </PageHead>
      <section className="band"><div className="wrap split start">
        <div className="flow"><h2>{localTitle}</h2><p>{local}</p></div>
        <div className="flow"><h2>What we check before pricing</h2><ul className="ticks">{factors.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </div></section>
      <section className="band stone"><div className="wrap split start">
        <div className="flow">
          <h2>{jobs ? `Services that suit ${name}` : "What we do"}</h2>
          {nearby}
        </div>
        <div className="links jobs">
          {jobs ? jobs.map((j) => <Link key={j.service} href={`/services/${j.service}`}><span>{getService(j.service)!.name}<small className="muted" style={{ display: "block", fontWeight: 400 }}>{j.why}</small></span><ArrowRight className="icon" aria-hidden /></Link>)
            : services.map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.name}<ArrowRight className="icon" aria-hidden /></Link>)}
          {jobs && <Link href="/services">All eight services<ArrowRight className="icon" aria-hidden /></Link>}
        </div>
      </div></section>
      <section className="band"><div className="wrap">
        <div className="head"><h2>Our work</h2><p className="lead">{name === "Cape Town" ? "Photos from our jobs in and around Cape Town." : !here.length ? `These photos come from our jobs in other areas, not from ${name}.`
          : `${here.length > 1 ? (here.length === 2 ? "The first two photos show" : "These photos show") : "The first photo shows"} our work in ${name}.${here.length < 3 ? " The rest come from other areas." : ""}`}</p></div>
        <div className="projects three">{projects.map((p) => <ProjectCard key={p.slug} project={p} />)}</div>
      </div></section>
      {faqs && <section className="band stone"><div className="wrap split r start"><JsonLd data={faqSchema(faqs)} /><div className="flow"><h2>Questions about building in {name}</h2><p><Link href="/faq">See all questions</Link></p></div><Faqs items={faqs} /></div></section>}
      <QuoteBand title={`Planning building work in ${name}?`} about={`a project in ${name}`} />
    </>
  );
}
