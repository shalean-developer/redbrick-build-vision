import Link from "next/link";
import { LocationPage } from "@/components/LocationPage";
import { areas } from "@/lib/locations";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 3600;
const path = "/locations/cape-town";
export const metadata = pageMetadata(path, "Construction Services Cape Town | Team Edlick",
  "Construction, tiling, renovation, waterproofing and paving across Cape Town, from the Atlantic Seaboard to the northern suburbs. What affects cost, and how to get a quote.");

export default function CapeTownPage() {
  return <LocationPage name="Cape Town" path={path} heading="Construction services in Cape Town" photo="painting"
    lead="Building, renovation and finishing work for homes and businesses, from the Atlantic Seaboard to the northern suburbs."
    localTitle="What affects building costs in Cape Town" local="Moisture, salt air and wind-driven rain are hard on buildings near the coast. Adhesives, membranes, fixings and paint have to be chosen with that in mind. Inland, clay soils, slopes and older pipework matter more."
    factors={["Access, parking, lifts, scaffolding and working-hour rules", "Damp, salt damage, cracks and surfaces that need repair first", "Materials, tile sizes, waterproofing systems and level of finish", "How many trades must follow each other"]}
    nearby={<><p>Each service has its own page on what is included, what affects the price and the questions people ask.</p>
      <p>Building work differs from one suburb to the next. Read about {areas.map((a, i, l) => <span key={a.slug}>{i > 0 && (i === l.length - 1 ? " and " : ", ")}<Link href={`/locations/${a.slug}`}>{a.name === "Cape Town City Bowl" ? "the City Bowl" : a.name}</Link></span>)}.</p></>} />;
}
