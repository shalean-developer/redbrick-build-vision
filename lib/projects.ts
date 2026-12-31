import type { StaticImageData } from "next/image";
import construction from "@/assets/gallery/edlick-01.png";
import tiling from "@/assets/gallery/edlick-02.png";
import painting from "@/assets/gallery/edlick-03.png";
import decking from "@/assets/gallery/edlick-04.png";
import paving from "@/assets/gallery/edlick-05.png";
import waterproofing from "@/assets/gallery/edlick-06.png";
import renovations from "@/assets/gallery/edlick-07.png";
import plumbing from "@/assets/gallery/edlick-08.png";
import shelving from "@/assets/gallery/edlick-09.png";
import coating from "@/assets/gallery/edlick-10.png";

export type ProjectImage = { src: string | StaticImageData; alt: string; width?: number; height?: number };
export type Project = {
  slug: string; title: string; service: string; location: string;
  /** Dashboard projects only: the date of the last edit, for the sitemap. */
  updated?: string;
  stage: "" | "in-progress" | "completed"; completedOn: string; description: string; scope: string[]; images: ProjectImage[];
};

const area = "Cape Town area";
const photo = (slug: string, title: string, service: string, src: StaticImageData, alt: string, description: string, scope: string[]): Project =>
  ({ slug, title, service, location: area, stage: "", completedOn: "", description, scope, images: [{ src, alt }] });

/**
 * The ten original portfolio photos. The owner has confirmed that they show genuine Team Edlick work.
 * Text describes only what is visible in each photo. Do not add a suburb, client, date or outcome
 * without a job record. New projects are added in the dashboard.
 */
export const portfolio: Project[] = [
  photo("brick-building-roof-trusses", "Brick building with timber roof trusses", "construction", construction,
    "Four workers inside a red brick building shell under timber roof trusses",
    "A face-brick building shell at roof stage, with the timber trusses up and the team working inside.", ["Face-brick walls", "Concrete beam and lintel work", "Timber roof trusses"]),
  photo("paved-courtyard", "Two-tone block-paved courtyard", "paving", paving,
    "Two workers laying grey and sand coloured paving blocks in a walled courtyard",
    "Interlocking pavers being laid in a two-tone pattern across a walled courtyard with a vehicle gate.", ["Bedding layer", "Interlocking pavers in two colours", "Cutting in along the edges"]),
  photo("timber-deck-mountain-view", "Timber deck with a mountain view", "decking-flooring", decking,
    "New timber deck boards beside a brick house, looking out over a valley and mountains",
    "Deck boards being fixed alongside a house, with the valley and mountains beyond.", ["Timber deck boards", "Edge alignment along the building"]),
  photo("commercial-exterior-repaint", "Commercial building exterior repaint", "painting", painting,
    "Painters on ladders repainting a commercial corner building in blue and grey",
    "A corner building being repainted in blue and grey, with several painters working from ladders.", ["Exterior walls on two street fronts", "Ladder access", "Two-colour finish"]),
  photo("masonry-and-slab-work", "Masonry and concrete work", "renovations", renovations,
    "Builders in hard hats laying bricks and mixing concrete inside a partly built brick structure",
    "Brickwork and concrete under way inside an existing brick enclosure, with the team on two levels.", ["Brickwork", "Concrete mixing and placing", "Clearing and sorting of rubble"]),
  photo("large-format-floor-tiling", "Large-format floor tiling", "tiling", tiling,
    "Workers laying large pale floor tiles across a commercial interior",
    "Large pale tiles being laid from a central line across an open interior.", ["Floor preparation", "Setting-out from a centre line", "Large-format floor tiles"]),
  photo("torch-on-roof-membrane", "Torch-on roof membrane", "waterproofing", waterproofing,
    "Worker heating a roll of torch-on waterproofing membrane on a flat roof",
    "Torch-on membrane being heated and rolled out over a flat roof surface.", ["Torch-on membrane", "Overlapped joints"]),
  photo("flat-roof-bitumen-coating", "Flat roof coating", "waterproofing", coating,
    "Worker spreading a black bitumen coating by hand across a flat roof",
    "A black coating being spread by hand across the joints of a large flat roof.", ["Coating over existing sheets", "Joint treatment"]),
  photo("external-drainage-pipes", "External drainage pipes", "plumbing", plumbing,
    "Drainage pipes with several branches laid in an open trench beside a plastered wall",
    "A run of drainage pipe with several branch connections, laid in an open trench beside a building.", ["Trench excavation", "Main drain and branch connections"]),
  photo("built-in-shelving-paintwork", "Painting built-in shelving", "painting", shelving,
    "Painter kneeling to paint the lower edge of white built-in shelves",
    "Built-in shelves being painted white by hand, with the timber back panel still exposed.", ["Priming and painting joinery", "Hand-finished edges"]),
];

/** The photo that represents each service. */
export const serviceImage = (slug: string) => portfolio.find((p) => p.service === slug)!.images[0];

/** 1200 x 630 crops for WhatsApp, Facebook and search previews. Dashboard projects use their own first photo. */
export const shareImage = (projectSlug: string) => (portfolio.some((p) => p.slug === projectSlug) ? `/share/${projectSlug}.jpg` : undefined);
export const serviceShareImage = (service: string) => { const p = portfolio.find((x) => x.service === service); return p && shareImage(p.slug); };
