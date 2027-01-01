import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { QuoteBand } from "@/components/QuoteBand";
import { serviceImage } from "@/lib/projects";
import { services } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/services", "Building and Renovation Services | Team Edlick",
  "Construction, renovations, tiling, waterproofing, paving, painting, decking, flooring and plumbing in Cape Town. See what each service includes.");

export default function ServicesPage() {
  return (
    <>
      <PageHead title="Our building and renovation services" lead="Eight trades, one team. Choose a single service, or ask us to plan several together." trail={[{ name: "Services", path: "/services" }]} />
      <section className="band"><div className="wrap rows">
        {services.map((s) => (
          <Link className="row" key={s.slug} href={`/services/${s.slug}`}>
            <div className="pic"><Image src={serviceImage(s.slug).src} alt="" sizes="(min-width: 760px) 230px, 92vw" /></div>
            <div className="words"><h2>{s.name}</h2><p>{s.summary}</p></div>
            <ArrowRight className="icon" aria-hidden />
          </Link>
        ))}
      </div></section>
      <section className="band stone"><div className="wrap">
        <div className="head"><h2>Which one do you need?</h2></div>
        <div className="projects three">
          <div className="flow"><h3>One clear job</h3><p>A roof that leaks, a driveway to pave, a floor to tile. Go straight to that service.</p></div>
          <div className="flow"><h3>Improving a home</h3><p>A bathroom, kitchen or whole house usually needs several trades. Start with <Link href="/services/renovations">renovations</Link>.</p></div>
          <div className="flow"><h3>Building something new</h3><p>Extensions, structural changes and new building work belong under <Link href="/services/construction">construction</Link>.</p></div>
        </div>
      </div></section>
      <QuoteBand title="Not sure where your project fits?" />
    </>
  );
}
