import { LocationPage } from "@/components/LocationPage";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 3600;
const path = "/locations/cape-town";
export const metadata = pageMetadata(path, "Construction Services Cape Town | Team Edlick",
  "Construction, tiling, renovation, waterproofing and paving across Cape Town, from the Atlantic Seaboard to the northern suburbs. What affects cost, and how to get a quote.");

export default function CapeTownPage() {
  return <LocationPage name="Cape Town" path={path}
    lead="Building, renovation and finishing work for homes and businesses, from the Atlantic Seaboard to the northern suburbs."
    intro="Each service has one page that explains what is included, what affects the price and the questions people ask. Choose the one closest to your project."
    suburbs={["Claremont", "Sea Point", "Bellville", "Observatory", "Rondebosch", "Camps Bay", "Woodstock", "Milnerton", "Durbanville", "Table View"]}
    localTitle="What affects building costs in Cape Town" local="Moisture, salt air and wind-driven rain are hard on buildings near the coast. Adhesives, membranes, fixings and paint have to be chosen with that in mind."
    factors={["Access, parking, lifts, scaffolding and working-hour rules", "Damp, salt damage, cracks and surfaces that need repair first", "Materials, tile sizes, waterproofing systems and level of finish", "How many trades must follow each other"]}
    sendTitle="What to send for a quicker quote" send={["The suburb and type of property", "Photos or drawings of the area", "Rough measurements or quantities", "When you would like to start, and any estate rules", "Whether you have already chosen materials"]} />;
}
