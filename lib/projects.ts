import type { StaticImageData } from "next/image";
import construction from "@/assets/gallery/edlick-01.png";
import tiling from "@/assets/gallery/edlick-02.png";
import painting from "@/assets/gallery/edlick-03.png";
import decking from "@/assets/gallery/edlick-04.png";
import paving from "@/assets/gallery/edlick-05.png";
import waterproofing from "@/assets/gallery/edlick-06.png";
import masonry from "@/assets/gallery/edlick-07.png";
import plumbing from "@/assets/gallery/edlick-08.png";
import shelving from "@/assets/gallery/edlick-09.png";
import coating from "@/assets/gallery/edlick-10.png";
import alterations from "@/assets/gallery/edlick-11.jpg";

export type ProjectImage = { src: string | StaticImageData; alt: string; width?: number; height?: number };
export type Project = {
  slug: string; title: string; service: string; location: string;
  /** The year of the job, where only the year is known. */
  year?: string;
  /** The date of the last edit, for the sitemap. */
  updated?: string;
  stage: "" | "in-progress" | "completed"; completedOn: string; description: string; scope: string[]; images: ProjectImage[];
};

const area = "Cape Town area";
/** Area and year of each job, given by the owner on 31 December 2026. */
const jobs: Record<string, { location: string; year: string }> = {
  "brick-building-roof-trusses": { location: "Pringle Bay", year: "2021" },
  "paved-courtyard": { location: "Brackenfell", year: "2023" },
  "timber-deck-mountain-view": { location: "Stellenbosch", year: "2024" },
  "commercial-exterior-repaint": { location: "Woodstock", year: "2024" },
  "masonry-and-slab-work": { location: "Constantia", year: "2025" },
  "wall-removal-and-bricked-up-openings": { location: "Sea Point", year: "2026" },
  "large-format-floor-tiling": { location: "Claremont", year: "2026" },
  "torch-on-roof-membrane": { location: "Sea Point", year: "2026" },
  "external-drainage-pipes": { location: "Bellville", year: "2025" },
  "built-in-shelving-paintwork": { location: "Watershed, V&A Waterfront", year: "2025" },
};
const photo = (slug: string, title: string, service: string, src: StaticImageData, alt: string, description: string, scope: string[]): Project =>
  ({ slug, title, service, location: area, ...(jobs[slug] && { ...jobs[slug], updated: "2026-12-31" }), stage: "", completedOn: "", description, scope, images: [{ src, alt }] });

/**
 * The original portfolio: ten jobs in eleven photos. The owner has confirmed that they show genuine Team Edlick work.
 * Text describes only what is visible in each photo, plus the area and year above. Do not add a client,
 * exact date or outcome without a job record. New projects are added in the dashboard.
 */
export const portfolio: Project[] = [
  photo("brick-building-roof-trusses", "Brick house with timber roof trusses", "construction", construction,
    "Four workers inside a red brick building shell under timber roof trusses",
    "A face-brick house at roof stage, with the timber trusses up and the team working inside.", ["Face-brick walls", "Concrete beam and lintel work", "Timber roof trusses"]),
  photo("paved-courtyard", "Two-tone block-paved courtyard", "paving", paving,
    "Two workers laying grey and sand coloured paving blocks in a walled courtyard",
    "Interlocking pavers being laid in a two-tone pattern across a walled courtyard with a vehicle gate.", ["Bedding layer", "Interlocking pavers in two colours", "Cutting in along the edges"]),
  photo("timber-deck-mountain-view", "Timber deck with a mountain view", "decking-flooring", decking,
    "New timber deck boards beside a brick building, looking out over a valley and mountains",
    "Deck boards being fixed alongside a building on a wine farm, with the valley and mountains beyond.", ["Timber deck boards", "Edge alignment along the building"]),
  photo("commercial-exterior-repaint", "Commercial building exterior repaint", "painting", painting,
    "Painters on ladders repainting a commercial corner building in blue and grey",
    "A corner building being repainted in blue and grey, with several painters working from ladders.", ["Exterior walls on two street fronts", "Ladder access", "Two-colour finish"]),
  photo("masonry-and-slab-work", "House brickwork and concrete", "construction", masonry,
    "Builders in hard hats laying bricks and mixing concrete inside a partly built brick structure",
    "Brickwork and concrete under way on a house build, with the team on two levels.", ["Brickwork", "Concrete mixing and placing", "Clearing and sorting of rubble"]),
  photo("wall-removal-and-bricked-up-openings", "Wall removal and bricked-up openings", "renovations", alterations,
    "Two workers beside a plastered building with its upper walls partly broken down and window openings bricked up",
    "The upper walls of a plastered building partly broken down, with old openings bricked up and rubble being cleared.", ["Breaking down upper walls", "Bricking up openings", "Clearing rubble"]),
  photo("large-format-floor-tiling", "Large-format floor tiling", "tiling", tiling,
    "Workers laying large pale floor tiles across a commercial interior",
    "Large pale tiles being laid from a central line across an open interior.", ["Floor preparation", "Setting-out from a centre line", "Large-format floor tiles"]),
  {
    ...photo("torch-on-roof-membrane", "Flat roof waterproofing", "waterproofing", waterproofing,
      "Worker heating a roll of torch-on waterproofing membrane on a flat roof",
      "Torch-on membrane being heated and rolled out over a flat roof, and a black coating spread over it.", ["Torch-on membrane", "Overlapped joints", "Coating spread over the sheets", "Joint treatment"]),
    images: [
      { src: waterproofing, alt: "Worker heating a roll of torch-on waterproofing membrane on a flat roof" },
      { src: coating, alt: "Worker spreading a black bitumen coating by hand across a flat roof" },
    ],
  },
  photo("external-drainage-pipes", "External drainage pipes", "plumbing", plumbing,
    "Drainage pipes with several branches laid in an open trench beside a plastered wall",
    "A run of drainage pipe with several branch connections, laid in an open trench beside a building.", ["Trench excavation", "Main drain and branch connections"]),
  photo("built-in-shelving-paintwork", "Painting built-in shelving", "painting", shelving,
    "Painter kneeling to paint the lower edge of white built-in shelves",
    "Built-in shelves being painted white by hand, with the timber back panel still exposed.", ["Priming and painting joinery", "Hand-finished edges"]),
];

/** The job that represents each service. */
const example = (service: string) => portfolio.find((p) => p.service === service);
export const serviceImage = (slug: string) => example(slug)!.images[0];

/** 1200 x 630 crops for WhatsApp, Facebook and search previews. Dashboard projects use their own first photo. */
export const shareImage = (projectSlug: string) => (portfolio.some((p) => p.slug === projectSlug) ? `/share/${projectSlug}.jpg` : undefined);
export const serviceShareImage = (service: string) => { const p = example(service); return p && shareImage(p.slug); };
