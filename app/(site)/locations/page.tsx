import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHead } from "@/components/PageHead";
import { QuoteBand } from "@/components/QuoteBand";
import { areas, regions } from "@/lib/locations";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/locations", "Areas We Work In Across Cape Town | Team Edlick",
  "Team Edlick Construction is based in Bellville and quotes for building work from Durbanville and Table View to Sea Point, Fish Hoek, Khayelitsha and Strand.");

export default function LocationsPage() {
  return (
    <>
      <PageHead title="Where we work" lead="We are based in Bellville and quote across Cape Town. Choose your area to see what matters for building work there." trail={[{ name: "Areas", path: "/locations" }]} />
      <section className="band"><div className="wrap areas">
        {regions.map((r) => <section key={r}><h2>{r}</h2><div className="links">
          {areas.filter((a) => a.region === r).map((a) => <Link key={a.slug} href={`/locations/${a.slug}`}><span>{a.name}<small>{a.includes.join(", ")}</small></span><ArrowRight className="icon" aria-hidden /></Link>)}
        </div></section>)}
      </div><div className="wrap more"><p>See also <Link href="/locations/cape-town">building work in Cape Town as a whole</Link>. Somewhere else? Ask us. We will tell you honestly whether we can get to you.</p></div></section>
      <section className="band stone"><div className="wrap split start">
        <h2>Do you need approved plans?</h2>
        <div className="flow">
          <p>Often, yes. The City of Cape Town requires approved plans for most building work, including many additions and alterations. Some minor works are exempt.</p>
          <p>If the building is more than 60 years old, you will usually need a heritage permit as well, although some parts of the city are exempt. Check before you set a start date.</p>
          <p><a href="https://www.capetown.gov.za/Family%20and%20home/residential-property-and-houses/build-or-renovate-your-property/preparing-to-build-or-renovate" target="_blank" rel="noopener noreferrer">Read the City&apos;s guide to building and renovating</a></p>
        </div>
      </div></section>
      <QuoteBand />
    </>
  );
}
