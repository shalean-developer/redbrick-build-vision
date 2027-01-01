import { blogPosts } from "./blog";
import { portfolio, serviceImage, type Project } from "./projects";
import { siteOrigin } from "./site";

/**
 * Plan for posts on the Google Business Profile. Nothing here talks to Google: staff put each post there
 * and then record it, so "Scheduled" and "Posted" always mean that a person said so.
 */
export const postStatuses = { draft: "Draft", ready: "Ready to post", scheduled: "Scheduled on Google", posted: "Posted on Google" } as const;
export type PostStatus = keyof typeof postStatuses;
/** The names Google shows for the button on an update. "Call now" uses the number on the profile and takes no link. */
export const postButtons = { "": "No button", learn: "Learn more", book: "Book", call: "Call now" } as const;
export type PostButton = keyof typeof postButtons;
export const maxPostLength = 1500;

/** `photo` is empty, the slug of an original portfolio project, or the name of an uploaded file. */
export type PostRow = { id: number; topic: string; body: string; button: PostButton; link: string; photo: string; planned_for: string; status: PostStatus; posted_on: string; idea: string };

export const today = (at = new Date()) => at.toLocaleDateString("en-CA", { timeZone: "Africa/Johannesburg" });
const addDays = (date: string, n: number) => new Date(Date.parse(date) + n * 86_400_000).toISOString().slice(0, 10);
/** The first Tuesday after today that has no post yet. */
export function nextSlot(taken: string[], from = today()) {
  let date = addDays(from, ((2 - new Date(from).getUTCDay() + 6) % 7) + 1);
  while (taken.includes(date)) date = addDays(date, 7);
  return date;
}
/** What the plan asks staff to do about a post now, if anything. */
export function postAlert(p: Pick<PostRow, "status" | "planned_for">, now = today()) {
  if (p.status === "posted" || p.planned_for > now) return "";
  if (p.status === "scheduled") return "Check that it is live, then mark it as posted";
  return p.planned_for === now ? "Post today" : "Late";
}
/** Google may refuse a post whose text holds contact details that it cannot verify. */
export const hasContactDetails = (text: string) => /(\+\d|\b0)[\d\s()-]{8,}\d|[^\s@]+@[^\s@]+\.[a-z]/i.test(text);

export type Idea = { key: string; topic: string; body: string; link: string; photo: string };
const starter = (slug: string, topic: string, ...text: string[]): Idea =>
  ({ key: `project:${slug}`, topic, body: [topic, ...text].join("\n\n"), link: `${siteOrigin}/projects/${slug}`, photo: slug });

/**
 * The first eight posts, in the order that suits a start in January: summer jobs first, roofs and drains before the winter rain.
 * The owner gave only the type of work, area and year of each job. The rest is general advice: do not add job details, prices or results.
 */
export const starters: Idea[] = [
  starter("timber-deck-mountain-view", "How to look after a timber deck in summer",
    "Sun and dry wind are hard on outdoor timber. A little care now helps the boards last.",
    "- Sweep out leaves and grit from between the boards.\n- Wash with a soft brush and mild soap, not a strong pressure washer.\n- Look for loose screws, splinters and boards that move.\n- If water soaks in instead of forming drops, the deck is ready for new oil or sealer. Apply it out of the midday sun.",
    "The photo shows a timber deck we worked on at a wine farm in Stellenbosch in 2024."),
  starter("commercial-exterior-repaint", "Painting outside? Most of the work comes before the paint",
    "New paint only holds as well as the wall under it. Before the first coat:",
    "- Wash off dust, chalky old paint and mould.\n- Scrape away anything loose or flaking.\n- Fill cracks, and find the cause of any damp first.\n- Prime bare plaster and repairs.\n- Let the wall dry fully.",
    "Dry summer weather is a good time for it. The photo shows a building we repainted in Woodstock in 2024."),
  starter("paved-courtyard", "Why does paving sink?",
    "When paving dips or rocks, the blocks are rarely the problem. It is usually what lies under them:",
    "- The ground was not compacted well enough.\n- The base layer is too thin for the weight on it, such as a car.\n- Water runs under the paving and washes the sand away.\n- The edges are not held in place, so blocks creep apart.",
    "Small dips can often be lifted and relaid once the cause is fixed. The photo shows block paving we laid in Brackenfell in 2023."),
  starter("large-format-floor-tiling", "Planning large floor tiles? Check the floor first",
    "Large tiles show every bump. A floor that looks flat can still leave raised edges or hollow spots.",
    "Before tiling, the floor should be clean, dry, solid and level. Cracks need attention first, and the layout should be planned from a centre line so that the cuts at the walls look even.",
    "Ask any tiler how they will prepare the floor, and whether levelling is part of the quote. The photo shows floor tiling we did in Claremont in 2026."),
  starter("wall-removal-and-bricked-up-openings", "Thinking of taking out a wall?",
    "Opening up a room can change how a home feels, but some walls hold up the roof or the floor above. Before any wall comes down:",
    "- Find out whether it carries weight. An engineer may need to check.\n- Ask whether you need approved building plans.\n- Look for pipes and electrical cables inside it.\n- Plan for dust, rubble and making good afterwards.",
    "The photo shows wall removal and bricked-up openings on our Sea Point job in 2026."),
  starter("masonry-and-slab-work", "What happens when a house is built?",
    "Every house is different, but the main stages usually follow this order:",
    "1. Approved plans and preparing the site\n2. Foundations and floor slab\n3. Brickwork\n4. Roof\n5. Plumbing and electrical pipes in the walls\n6. Plaster, floors, paint and fittings",
    "Knowing the order helps you plan payments, inspections and choices such as tiles in good time. The photo shows brickwork and concrete on a house we worked on in Constantia in 2025."),
  starter("torch-on-roof-membrane", "Get your flat roof checked before the winter rain",
    "Cape Town's rain comes in winter, and dry weather is the time to find a weak spot. Look for:",
    "- Bubbles, cracks or lifting joints in the waterproofing\n- Puddles that stay long after rain\n- Blocked outlets and gutters\n- Damp marks on the ceiling below",
    "Repairs need a dry roof, so don't wait for the first leak. The photo shows flat roof waterproofing we did in Sea Point in 2026."),
  starter("external-drainage-pipes", "Signs that you have a drainage problem",
    "Drains usually give a warning before they fail. Watch for:",
    "- Water that drains slowly in more than one place\n- Gurgling from a toilet, shower or basin\n- A bad smell outside or near a drain\n- A wet patch or very green strip in the garden when it hasn't rained",
    "One slow basin is often a simple blockage. Several together can mean a problem in the main pipe. The photo shows drainage pipes we worked on in Bellville in 2025."),
];

/** Every topic the website can offer: the first eight, then projects, then guides. New projects from the dashboard join by themselves. */
export function ideas(projects: Project[]): Idea[] {
  const covered = new Set(starters.map((s) => s.key));
  return [
    ...starters,
    ...projects.filter((p) => !covered.has(`project:${p.slug}`)).map((p): Idea => {
      const place = [p.location, p.year ?? p.completedOn.slice(0, 4)].filter(Boolean).join(", ");
      const work = p.scope.length ? `The work:\n${p.scope.map((s) => `- ${s}`).join("\n")}` : "";
      return { key: `project:${p.slug}`, topic: p.title, link: `${siteOrigin}/projects/${p.slug}`, photo: portfolio.some((o) => o.slug === p.slug) ? p.slug : "",
        body: [place ? `${p.title} (${place})` : p.title, p.description, work].filter(Boolean).join("\n\n").slice(0, maxPostLength) };
    }),
    ...blogPosts.map((g): Idea => ({ key: `guide:${g.slug}`, topic: g.title, link: `${siteOrigin}/blog/${g.slug}`, photo: portfolio.find((p) => p.images[0] === serviceImage(g.service))?.slug ?? "",
      body: [g.title, g.description, "Read the full guide on our website."].join("\n\n") })),
  ];
}

const isFile = (photo: string) => photo.endsWith(".jpg");
/** Where staff can see and download the photo of a post. The original portfolio photos are all JPEG files, whatever their names say. */
export function postPhoto(p: Pick<PostRow, "photo" | "topic">): { src: string; alt: string } | undefined {
  if (isFile(p.photo)) return { src: `/admin/files/${p.photo}`, alt: `Photo for ${p.topic}` };
  const image = portfolio.find((x) => x.slug === p.photo)?.images[0];
  return image && { src: typeof image.src === "string" ? image.src : image.src.src, alt: image.alt };
}
export const uploadedPhoto = (photo: string) => (isFile(photo) ? [photo] : []);
