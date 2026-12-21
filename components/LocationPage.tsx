import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "./JsonLd";
import { PageHead } from "./PageHead";
import { ProjectCard } from "./ProjectCard";
import { QuoteBand } from "./QuoteBand";
import { serviceImage } from "@/lib/projects";
import { pageUrl } from "@/lib/seo";
import { getProjects } from "@/lib/server/content";
import { services } from "@/lib/services";
import { siteOrigin } from "@/lib/site";

type Props = {
  name: string; path: string; lead: string; intro: string; localTitle: string; local: string; factors: string[];
  sendTitle: string; send: string[]; suburbs?: string[];
};

export function LocationPage({ name, path, lead, intro, localTitle, local, factors, sendTitle, send, suburbs }: Props) {
  const projects = getProjects().slice(0, 3);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: `Construction services in ${name}`, serviceType: services.map((s) => s.name), url: pageUrl(path), provider: { "@id": `${siteOrigin}/#organization` }, areaServed: { "@type": "Place", name: name === "Cape Town" ? "Cape Town, Western Cape" : `${name}, Cape Town, Western Cape` } }} />
      <PageHead title={`Construction services in ${name}`} lead={lead} image={serviceImage(name === "Bellville" ? "paving" : "painting")} trail={[{ name: "Areas", path: "/locations" }, { name, path }]}>
        <div className="btns"><Link className="btn" href="/contact#quote">Request a quote</Link></div>
      </PageHead>
      <section className="band"><div className="wrap split start">
        <div className="flow"><h2>What we do here</h2><p>{intro}</p>{suburbs && <p className="muted">We quote in areas such as {suburbs.slice(0, -1).join(", ")} and {suburbs.at(-1)}.</p>}</div>
        <div className="links">{services.map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.name}<ArrowRight className="icon" aria-hidden /></Link>)}</div>
      </div></section>
      <section className="band stone"><div className="wrap split start">
        <div className="flow"><h2>{localTitle}</h2><p>{local}</p><ul className="ticks">{factors.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div className="flow"><h2>{sendTitle}</h2><ul className="ticks">{send.map((x) => <li key={x}>{x}</li>)}</ul><p><Link href="/contact#quote">Open the quote form</Link></p></div>
      </div></section>
      <section className="band"><div className="wrap">
        <div className="head"><h2>Our work</h2><p className="lead">These photos come from the wider Cape Town area{name === "Bellville" ? ", not specifically from Bellville" : ""}.</p></div>
        <div className="projects three">{projects.map((p) => <ProjectCard key={p.slug} project={p} />)}</div>
      </div></section>
      <QuoteBand title={`Planning building work in ${name}?`} about={`a project in ${name}`} />
    </>
  );
}
