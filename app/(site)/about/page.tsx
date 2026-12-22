import Image from "next/image";
import Link from "next/link";
import { PageHead } from "@/components/PageHead";
import { QuoteBand } from "@/components/QuoteBand";
import { portfolio } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/about", "About Team Edlick Construction | Bellville, Cape Town",
  "Team Edlick Construction is a Bellville building team that coordinates construction, renovation and finishing trades for homes and businesses in Cape Town.");

const values = [
  ["Safety", "We plan work to protect clients, neighbours and the people on site."],
  ["Quality", "Preparation gets as much attention as the finish you see."],
  ["Integrity", "We say what is included, what is not, and what we do not know yet."],
  ["Accountability", "You know who is responsible for the next step."],
  ["Growth", "We want people on our team to build skills as well as buildings."],
  ["Results", "The job is done when it works for the people who use the space."],
];

export default function AboutPage() {
  const photo = portfolio[4].images[0];
  return (
    <>
      <PageHead title="About Team Edlick" lead="We are a building team in Bellville, working on homes and commercial properties around Cape Town." image={portfolio[0].images[0]} trail={[{ name: "About", path: "/about" }]}>
        <div className="btns"><Link className="btn" href="/projects">See our work</Link></div>
      </PageHead>
      <section className="band"><div className="wrap split">
        <div className="flow">
          <h2>Many trades, one plan</h2>
          <p>Team Edlick Construction (Team Edlick PVT Ltd) brings together construction, renovation, tiling, waterproofing, paving, painting, decking, flooring and plumbing work.</p>
          <p>Those trades depend on each other. A tiler needs a flat, dry, waterproofed surface. A painter needs sound plaster. A paver needs drains that are already in the ground. We plan them as one job, so the order makes sense and responsibility stays clear.</p>
          <p><Link href="/services">See what each service includes</Link></p>
        </div>
        <Image className="photo" src={photo.src} alt={photo.alt} sizes="(min-width: 900px) 46vw, 92vw" />
      </div></section>
      <section className="band dark"><div className="wrap split start">
        <div className="flow"><h2>Our vision</h2><p className="lead">To be the contractor our customers want to work with and our employees are proud to work for.</p></div>
        <div className="flow"><h2>Our mission</h2><p className="lead">To deliver good work at a fair price, through a motivated and skilled team, with safety and integrity.</p></div>
      </div></section>
      <section className="band stone"><div className="wrap split r start"><h2>What we hold ourselves to</h2><div className="reasons">{values.map(([t, b]) => <div key={t}><h3>{t}</h3><p>{b}</p></div>)}</div></div></section>
      <QuoteBand />
    </>
  );
}
