import { LocationPage } from "@/components/LocationPage";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 3600;
const path = "/locations/bellville";
export const metadata = pageMetadata(path, "Construction Services Bellville | Team Edlick",
  "Building team based in Postma Street, Bellville. Construction, tiling, painting, paving, waterproofing, renovation and plumbing work, quoted for your property.");

export default function BellvillePage() {
  return <LocationPage name="Bellville" path={path}
    lead="Our office is in Postma Street, Bellville. We quote for homes and business premises here and in the surrounding northern suburbs."
    intro="We price the actual work and the conditions on site. There is no flat Bellville rate, because two similar houses can need very different preparation."
    localTitle="What we look at before pricing" local="A first look at the property tells us most of what we need."
    factors={["The type of property and the exact areas affected", "Access, parking, loading and working hours", "The condition of existing surfaces", "Materials, quantities and level of finish", "Whether several trades are involved"]}
    sendTitle="What to send for a Bellville quote" send={["The address or nearest cross-street, and the type of property", "Photos or drawings of the spaces", "Rough measurements, if you have them", "When you would like to start", "Any materials or fittings you have already chosen"]} />;
}
