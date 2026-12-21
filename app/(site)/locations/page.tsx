import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { QuoteBand } from "@/components/QuoteBand";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/locations", "Areas We Work In: Cape Town & Bellville | Team Edlick",
  "Team Edlick Construction is based in Bellville and quotes for building, renovation and finishing work across Cape Town and its surrounding suburbs.");

export default function LocationsPage() {
  return (
    <>
      <PageHead title="Where we work" lead="We are based in Bellville and quote for work across Cape Town." trail={[{ name: "Areas", path: "/locations" }]} />
      <section className="band"><div className="wrap rows">
        <Link className="row" style={{ gridTemplateColumns: "minmax(0,1fr) auto" }} href="/locations/cape-town"><div style={{ gridColumn: 1 }}><h2>Cape Town</h2><p>From the Atlantic Seaboard to the northern suburbs, and what coastal conditions mean for building work.</p></div><ArrowRight style={{ gridColumn: 2 }} className="icon" aria-hidden /></Link>
        <Link className="row" style={{ gridTemplateColumns: "minmax(0,1fr) auto" }} href="/locations/bellville"><div style={{ gridColumn: 1 }}><h2>Bellville</h2><p>Our home base, and what to send us for a Bellville quote.</p></div><ArrowRight style={{ gridColumn: 2 }} className="icon" aria-hidden /></Link>
      </div><div className="wrap more"><p className="muted">Somewhere else? Ask us. We will tell you honestly whether we can get to you.</p></div></section>
      <QuoteBand />
    </>
  );
}
