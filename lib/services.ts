export type Faq = { question: string; answer: string };
export type Service = {
  slug: string;
  name: string;
  /** Used before "services", where the name itself does not read well. */
  adjective?: string;
  /** One line for cards. */
  short: string;
  /** Opening paragraph and search description. */
  summary: string;
  benefits: string[];
  scope: string[];
  /** What to settle before work starts. */
  materials: string;
  pricing: string;
  faqs: Faq[];
  related: string[];
  guides: string[];
  keywords: string[];
};

export const services: Service[] = [
  {
    slug: "construction",
    name: "Construction",
    short: "Extensions, alterations, brickwork and new building work.",
    summary: "Building work for homes and commercial properties: extensions, structural alterations, brick and concrete work, and the finishing trades that follow.",
    benefits: [
      "One team coordinates structure, services and finishes, so trades do not undo each other's work",
      "Checks happen before walls, floors and ceilings are closed up",
      "Assumptions and exclusions are written into the quote",
    ],
    scope: ["Extensions and additional rooms", "Brickwork, blockwork and concrete", "Structural alterations, with an engineer where required", "Commercial fit-out building work", "Making good and finishing"],
    materials: "Materials and systems follow the approved drawings, the scope and the site conditions.",
    pricing: "New building and structural work needs drawings, site information and a defined scope before a price can be fixed. Engineering, access, finishes and timing all change the budget.",
    faqs: [{ question: "Do structural changes need an engineer?", answer: "Where work affects the structure, an engineer or other competent professional should confirm the design before construction goes ahead." }],
    related: ["renovations", "paving", "waterproofing"],
    guides: ["how-long-does-renovation-take", "bathroom-renovation-cost-south-africa"],
    keywords: ["building contractor Cape Town", "construction company Bellville", "house extensions Cape Town"],
  },
  {
    slug: "renovations",
    name: "Renovations",
    adjective: "Renovation",
    short: "Kitchens, bathrooms and whole-home upgrades.",
    summary: "Kitchen, bathroom and whole-home renovations, planned so that strip-out, plumbing, waterproofing, tiling and painting happen in the right order.",
    benefits: [
      "One brief covers every trade the room needs",
      "Work can be phased to limit disruption where the sequence allows it",
      "Changes are agreed in writing before they are done",
    ],
    scope: ["Bathroom renovations", "Kitchen renovations", "Apartment and whole-home refreshes", "Layout changes, subject to structural review", "Built-in shelving and interior finishing"],
    materials: "Decide on tiles, fittings and finishes early. Their lead times often set the programme.",
    pricing: "A renovation price is built up from the agreed strip-out, building, plumbing, wet-area and finishing work. Existing conditions and your choice of finishes make the biggest difference.",
    faqs: [
      { question: "Can we live in the house during the renovation?", answer: "That depends on the rooms affected, the dust and noise, when water or power must be off, and whether living and working areas can be kept safely apart." },
      { question: "Can the work be done in phases?", answer: "Yes, as long as each phase still allows safe access, inspections and proper curing or drying time." },
    ],
    related: ["tiling", "plumbing", "painting"],
    guides: ["bathroom-renovation-cost-south-africa", "how-long-does-renovation-take", "tiling-mistakes-to-avoid"],
    keywords: ["home renovations Cape Town", "bathroom renovation Cape Town", "kitchen renovation Cape Town"],
  },
  {
    slug: "tiling",
    name: "Tiling",
    short: "Bathrooms, kitchens, floors and outdoor areas.",
    summary: "Floor and wall tiling in Cape Town for bathrooms, kitchens, living areas and commercial spaces, including surface preparation and wet-area waterproofing.",
    benefits: [
      "The surface is checked and levelled before tiles go down",
      "Wet areas are waterproofed before they are covered",
      "The layout is planned first, so cuts and lines fall where they should",
    ],
    scope: ["Bathroom wall and floor tiling", "Kitchen and living-area floors", "Large-format and natural stone tiles", "Outdoor tiling", "Tile repairs and re-grouting"],
    materials: "Tile size, adhesive, grout, trims, surface preparation and waterproofing should be decided together.",
    pricing: "Tiling is priced once the surface condition, tile format, layout and wet-area requirements are known.",
    faqs: [
      { question: "Can I supply my own tiles?", answer: "Yes. We can supply the tiles or install yours. The quote states who supplies tiles, trims, adhesive and grout." },
      { question: "Must a bathroom be waterproofed before tiling?", answer: "Where the area needs a waterproofing system, it should be completed and checked before the tiles cover it." },
    ],
    related: ["waterproofing", "renovations", "paving"],
    guides: ["cost-of-tiling-cape-town", "tiling-mistakes-to-avoid", "bathroom-renovation-cost-south-africa"],
    keywords: ["tiling Cape Town", "tilers Cape Town", "bathroom tiling Cape Town"],
  },
  {
    slug: "waterproofing",
    name: "Waterproofing",
    short: "Flat roofs, balconies and wet areas.",
    summary: "Waterproofing for flat roofs, balconies, bathrooms and slabs in Cape Town. We look for the source of the leak before recommending a repair.",
    benefits: [
      "The cause is investigated before a method is chosen",
      "Corners, outlets and edges get attention, because that is where most failures start",
      "Work is checked before tiles or screeds hide it",
    ],
    scope: ["Torch-on membranes and liquid systems", "Balcony waterproofing before retiling", "Bathroom and wet-area waterproofing", "Roof leak investigation and repair", "Reinstating finishes afterwards"],
    materials: "The system must suit the surface, the expected movement, the exposure to weather and the finish that goes on top.",
    pricing: "Waterproofing is priced around the source of the leak, preparation, detailing, the system used and any finishes that must be lifted and replaced.",
    faqs: [
      { question: "Do you inspect before recommending a repair?", answer: "Yes. The source of the water and the detail that failed should be found before choosing a repair method." },
      { question: "Can a leak be fixed without retiling everything?", answer: "Sometimes. It depends on where the failure is and whether the surrounding work can be kept reliably." },
    ],
    related: ["tiling", "renovations", "painting"],
    guides: ["waterproofing-cost-cape-town", "bathroom-renovation-cost-south-africa"],
    keywords: ["waterproofing Cape Town", "roof waterproofing Cape Town", "balcony waterproofing Cape Town"],
  },
  {
    slug: "paving",
    name: "Paving",
    short: "Driveways, courtyards and walkways.",
    summary: "Driveway, courtyard and walkway paving in Cape Town, with the base, drainage and edges built for the traffic the surface will carry.",
    benefits: [
      "Base layers suited to feet or vehicles, not one standard for both",
      "Falls and drainage planned so water runs away from the building",
      "Firm edges that stop the pattern from spreading",
    ],
    scope: ["Driveways and parking areas", "Courtyards, patios and walkways", "Excavation, base layers and compaction", "Drainage channels and edge restraints", "Repairs to sunken or loose paving"],
    materials: "Choose pavers, bedding, base layers, drainage and edge restraints for the way the area will be used.",
    pricing: "Paving is priced on excavation, base preparation, edges, drainage, expected load and the paver you choose. A site visit confirms the build-up.",
    faqs: [{ question: "What makes paving last?", answer: "Mostly what you cannot see: base preparation, compaction, drainage, edge restraint and jointing, matched to the vehicles that will use it." }],
    related: ["construction", "decking-flooring", "waterproofing"],
    guides: ["paving-cost-per-square-metre-cape-town", "best-flooring-options-south-africa"],
    keywords: ["paving Cape Town", "driveway paving Cape Town", "paving contractors Bellville"],
  },
  {
    slug: "painting",
    name: "Painting",
    short: "Interior and exterior, homes and business premises.",
    summary: "Interior and exterior painting for homes and business premises in Cape Town, starting with proper preparation of the surface.",
    benefits: [
      "Cracks, flaking paint and damp are dealt with before the first coat",
      "Floors, joinery and furniture are protected while we work",
      "Commercial work can be phased around opening hours",
    ],
    scope: ["Interior walls, ceilings and trim", "Exterior walls and facades", "Crack repair and surface preparation", "Doors, shelving and joinery", "Repainting commercial buildings"],
    materials: "The primer and paint system depend on the surface, its exposure to sun, salt and rain, and the condition of the old coating.",
    pricing: "Painting is priced on the measured area, the preparation needed, access and the paint system.",
    faqs: [{ question: "Is preparation included in the price?", answer: "It should be stated in the quote. Cracks, peeling paint, damp and new plaster can all change the work required." }],
    related: ["renovations", "waterproofing", "construction"],
    guides: ["painting-cost-cape-town"],
    keywords: ["painters Cape Town", "exterior painting Cape Town", "house painting Bellville"],
  },
  {
    slug: "decking-flooring",
    name: "Decking & Flooring",
    short: "Outdoor decks and indoor floors.",
    summary: "Timber and composite decks, plus indoor flooring, installed in Cape Town with attention to drainage, structure, moisture and neat edges.",
    benefits: [
      "The structure below the deck is planned as carefully as the boards",
      "Fixings and finishes are chosen for coastal conditions where needed",
      "Clean transitions between deck, tiles and indoor floors",
    ],
    scope: ["Timber and composite decks", "Pool surrounds and outdoor entertainment areas", "Indoor floor installation and replacement", "Deck repairs", "Levelling and edge details"],
    materials: "Product choice, structure, fixings, moisture exposure and edge details should be settled before installation.",
    pricing: "Decking and flooring are priced on the structure or surface below, the product, drainage and edge details.",
    faqs: [{ question: "Timber or composite decking?", answer: "It depends on the look you want, how much maintenance you will do, the exposure to sun and rain, the structure and your budget. We can price both." }],
    related: ["paving", "construction", "painting"],
    guides: ["best-flooring-options-south-africa"],
    keywords: ["decking Cape Town", "timber decks Cape Town", "flooring installation Cape Town"],
  },
  {
    slug: "plumbing",
    name: "Plumbing",
    short: "Drainage, bathrooms and leak repairs.",
    summary: "Plumbing as part of building and renovation work in Cape Town: drainage, bathroom and kitchen pipework, replacements and leak repairs.",
    benefits: [
      "Pipework is tested before it is tiled or built over",
      "Opening up and making good are planned with the repair",
      "Plumbing is coordinated with tiling, paving and renovation work",
    ],
    scope: ["Drainage pipes and repairs", "Bathroom and kitchen pipework", "Mixers, valves and sanitaryware", "Leak investigation and repair", "Making good after plumbing work"],
    materials: "Pipes and fittings must suit the use, stay accessible for maintenance and meet the local standards that apply.",
    pricing: "Plumbing is priced once the fault, the access route, the replacement parts and the making good are understood.",
    faqs: [
      { question: "Do you investigate leaks?", answer: "Yes. Leaks and pressure problems can be scoped as part of the work, and we agree on access and making good before the repair." },
      { question: "Will I need a plumbing certificate?", answer: "Some work requires a certificate from an appropriately registered plumber. Ask us who the responsible plumber is before that work starts." },
    ],
    related: ["renovations", "tiling", "waterproofing"],
    guides: ["plumbing-cost-cape-town", "bathroom-renovation-cost-south-africa"],
    keywords: ["plumbing Cape Town", "bathroom plumbing Cape Town", "drainage repairs Cape Town"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const sharedFaqs: Faq[] = [
  { question: "How soon can work start?", answer: "It depends on availability, materials, access and the size of the job. We confirm the proposed programme with the quote or before work begins." },
  { question: "Are your quotes fixed?", answer: "Where the scope and finishes are clear, the price is based on that agreed work. Anything hidden that we cannot check beforehand is listed as an assumption or a provisional item." },
];

export const generalFaqs: Faq[] = [
  { question: "How do I get a quote?", answer: "Send us the property's location, a short description of the work and some photos through the quote form or on WhatsApp. We tell you whether we need to visit the site before pricing." },
  { question: "What should I send with my request?", answer: "Photos of the area, approximate measurements, any drawings you have, and when you would like the work done. Mention parking, stairs, estate rules or tenants if they affect access." },
  { question: "Which areas do you cover?", answer: "Bellville, the rest of Cape Town and the surrounding suburbs. If you are further away, ask us and we will tell you whether we can help." },
  { question: "Do you work on business premises as well as homes?", answer: "Yes. We quote for both residential and commercial work. For occupied buildings, tell us about working hours and access so the work can be planned around them." },
  { question: "Can you handle several trades in one project?", answer: "Yes. That is often the better way to do it, because plumbing, waterproofing, tiling and painting have to follow each other in the right order." },
  ...sharedFaqs,
  { question: "What happens if the work changes along the way?", answer: "We agree changes to the original quotation with you in writing before they go ahead." },
];

export const process = [
  { title: "Tell us about it", body: "Send the location, photos and what you want done." },
  { title: "We assess the site", body: "We check access, existing conditions and anything that could change the price." },
  { title: "You get a written quote", body: "It lists the work, the assumptions and what is not included." },
  { title: "We do the work", body: "Trades follow in the right order, with checks before anything is covered up." },
  { title: "We walk through it together", body: "You point out anything that needs attention before handover." },
];
