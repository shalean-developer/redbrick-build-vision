export type Faq = { question: string; answer: string };
export type Service = {
  slug: string;
  name: string;
  /** Search title and page heading. Each page owns one group of searches, so do not repeat another page's main words. See docs/keywords.md. */
  title: string;
  heading: string;
  /** One line for cards. */
  short: string;
  /** Opening paragraph and search description. */
  summary: string;
  /** The jobs people search for by name, each in its own short section. */
  topics: { heading: string; text: string }[];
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
    title: "Building Contractors in Cape Town | Team Edlick",
    heading: "Building contractors in Cape Town",
    short: "Extensions, alterations, brickwork and new building work.",
    summary: "Building contractors for Cape Town homes and business premises: new houses, extensions, structural alterations, brickwork, concrete and finishing trades.",
    topics: [
      { heading: "New houses", text: "We build from the foundations to the finishing trades. Before we can price a new house we need the drawings, the engineer's details and information about the ground. With those, the quote can list what is included at each stage." },
      { heading: "House extensions and extra rooms", text: "An extra bedroom, a garage or a second storey starts with two questions: what the approved plans allow, and what the existing foundations and walls can carry. We look at both before talking about finishes." },
      { heading: "Structural alterations", text: "Taking out a wall can open up a house, but some walls hold up the roof or the floor above. An engineer confirms the design first. We then do the building work and make good around it." },
    ],
    benefits: [
      "One team coordinates structure, services and finishes, so trades do not undo each other's work",
      "Checks happen before walls, floors and ceilings are closed up",
      "Assumptions and exclusions are written into the quote",
    ],
    scope: ["New houses", "Extensions and additional rooms", "Brickwork, blockwork and concrete", "Structural alterations, with an engineer where required", "Commercial fit-out building work", "Making good and finishing"],
    materials: "Materials and systems follow the approved drawings, the scope and the site conditions.",
    pricing: "New building and structural work needs drawings, site information and a defined scope before a price can be fixed. Engineering, access, finishes and timing all change the budget.",
    faqs: [{ question: "Do structural changes need an engineer?", answer: "Where work affects the structure, an engineer or other competent professional should confirm the design before construction goes ahead." }],
    related: ["renovations", "paving", "waterproofing"],
    guides: ["how-long-does-renovation-take", "bathroom-renovation-cost-south-africa"],
    keywords: ["building contractors Cape Town", "house extensions Cape Town", "home builders Cape Town"],
  },
  {
    slug: "renovations",
    name: "Renovations",
    title: "Home Renovations Cape Town: Kitchens & Bathrooms | Team Edlick",
    heading: "Home, kitchen and bathroom renovations in Cape Town",
    short: "Kitchens, bathrooms and whole-home upgrades.",
    summary: "Home renovations in Cape Town, from kitchens and bathrooms to whole houses, with plumbing, waterproofing, tiling and painting done in the right order.",
    topics: [
      { heading: "Bathroom renovations", text: "A bathroom needs more trades than any other small room. Old tiles come out, pipes are moved or replaced and tested, wet areas are waterproofed, and only then do the new tiles and fittings go in. One team plans the whole sequence." },
      { heading: "Kitchen renovations", text: "Settle the layout first, because it decides where water, drainage and power must go. We plan the building, plumbing, tiling and painting around your cupboard installer's dates, so the kitchen is out of use for as short a time as the work allows." },
      { heading: "Whole-home renovations", text: "When several rooms need work, the order saves money: structure and pipes first, then wet areas, floors and paint. If you are staying in the house, we can look at doing it in phases." },
    ],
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
    keywords: ["home renovations Cape Town", "bathroom renovations Cape Town", "kitchen renovations Cape Town"],
  },
  {
    slug: "tiling",
    name: "Tiling",
    title: "Tilers in Cape Town: Floors, Bathrooms & Kitchens | Team Edlick",
    heading: "Tilers in Cape Town for floors, bathrooms and kitchens",
    short: "Bathrooms, kitchens, floors and outdoor areas.",
    summary: "Tilers in Cape Town for bathrooms, kitchens, living areas and commercial floors, including surface preparation and waterproofing of wet areas before tiling.",
    topics: [
      { heading: "Bathroom tiling", text: "Showers and bathroom floors are waterproofed before they are tiled, and the floor is laid to fall towards the drain. Grout on its own does not keep water out." },
      { heading: "Floor tiling", text: "Large tiles show every dip in a floor. We check how flat and dry the base is, level it where needed, and plan the layout so that narrow cuts do not end up in the doorway." },
      { heading: "Tile repairs", text: "Loose, hollow or cracked tiles often point to a problem underneath. We look for the cause before replacing them, so that the new tiles do not fail in the same place." },
    ],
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
    keywords: ["tilers Cape Town", "tiling Cape Town", "bathroom tiling Cape Town"],
  },
  {
    slug: "waterproofing",
    name: "Waterproofing",
    title: "Waterproofing & Roof Repairs Cape Town | Team Edlick",
    heading: "Waterproofing and roof repairs in Cape Town",
    short: "Flat roofs, balconies and wet areas.",
    summary: "Waterproofing and roof leak repairs in Cape Town for flat roofs, balconies, bathrooms and slabs. We find the source of the leak before recommending a repair.",
    topics: [
      { heading: "Roof waterproofing and leak repairs", text: "Water can enter a roof in one place and drip through the ceiling in another. We check joints, outlets, parapets and flashings first. A small, sound repair may be enough, or the whole membrane may need replacing." },
      { heading: "Balcony waterproofing", text: "A leaking balcony usually has to be opened up, because the membrane sits below the tiles. Falls, outlets and door thresholds are corrected before the new waterproofing and tiles go on." },
      { heading: "Damp walls", text: "Damp at skirting height, halfway up a wall and under a window all have different causes. We find where the water comes from before anything is sealed or painted." },
    ],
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
    keywords: ["waterproofing Cape Town", "roof repairs Cape Town", "waterproofing companies Cape Town"],
  },
  {
    slug: "paving",
    name: "Paving",
    title: "Paving Company in Cape Town: Driveways & Patios | Team Edlick",
    heading: "Paving in Cape Town for driveways, patios and walkways",
    short: "Driveways, courtyards and walkways.",
    summary: "Paving company in Cape Town for driveways, patios, courtyards and walkways, with the base, drainage and edges built for the traffic the surface will carry.",
    topics: [
      { heading: "Driveway and brick paving", text: "A brick driveway carries cars every day, so it needs a deeper, well-compacted base than a garden path. Firm edges stop the bricks from spreading, and the fall takes rainwater away from the house and garage." },
      { heading: "Patio and courtyard paving", text: "Patios sit close to walls and doors. We keep the finished level below the damp-proof course and plan where rain will run, so that new paving does not push water into the house." },
      { heading: "Paving repairs", text: "Sunken or loose paving can often be lifted, the base corrected and the same bricks laid again. If tree roots or a leaking pipe caused the movement, that comes first." },
    ],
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
    keywords: ["paving Cape Town", "paving companies Cape Town", "driveway paving Cape Town"],
  },
  {
    slug: "painting",
    name: "Painting",
    title: "Painters in Cape Town: Interior & Exterior | Team Edlick",
    heading: "Painters in Cape Town for homes and businesses",
    short: "Interior and exterior, homes and business premises.",
    summary: "Painters in Cape Town for interior and exterior work on homes and business premises, starting with proper preparation of walls, ceilings, woodwork and roofs.",
    topics: [
      { heading: "Exterior house painting", text: "Sun, salt and winter rain wear paint faster on some walls than others. We wash, scrape, repair cracks and prime before the finishing coats, because most peeling starts with skipped preparation." },
      { heading: "Interior painting", text: "Floors and furniture are covered, marks and cracks are filled, and water stains are traced before they are painted over. Rooms can be done one at a time if you are living there." },
      { heading: "Painting contractors for business premises", text: "Shops, offices and rental properties can be painted in sections or outside trading hours. Tell us when you are open and who needs access, and we plan the quote around it." },
    ],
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
    keywords: ["painters Cape Town", "painting contractors Cape Town", "house painters Cape Town"],
  },
  {
    slug: "decking-flooring",
    name: "Decking & Flooring",
    title: "Decking Cape Town: Timber, Composite & Flooring | Team Edlick",
    heading: "Decking and flooring in Cape Town",
    short: "Outdoor decks and indoor floors.",
    summary: "Timber and composite decking in Cape Town, plus indoor flooring, installed with attention to the structure below, drainage, moisture and neat edges.",
    topics: [
      { heading: "Timber decking", text: "Real timber looks warm and can be sanded and re-oiled, but it needs regular care in the Cape sun. Gaps, airflow under the boards and the right fixings decide how long it lasts." },
      { heading: "Composite decking", text: "Composite boards cost more at the start and need less upkeep. They get hot in full sun and need support at the spacing the manufacturer gives, so the frame is planned around the board you choose." },
      { heading: "Pool decks", text: "Around a pool, grip, drainage and corrosion matter most. We plan how water drains through or off the deck and keep access to the pump, pipes and covers." },
      { heading: "Indoor flooring", text: "The base must be flat and dry before a new floor goes down. We check both, then deal with door heights, skirtings and the join to tiled rooms." },
    ],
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
    keywords: ["decking Cape Town", "composite decking Cape Town", "flooring Cape Town"],
  },
  {
    slug: "plumbing",
    name: "Plumbing",
    title: "Plumbers in Cape Town: Leaks, Drains & Bathrooms | Team Edlick",
    heading: "Plumbers in Cape Town for leaks, drains and bathrooms",
    short: "Drainage, bathrooms and leak repairs.",
    summary: "Plumbers in Cape Town for leak repairs, drainage, and bathroom and kitchen pipework, with the walls, floors and tiles made good after the work.",
    topics: [
      { heading: "Leak repairs", text: "A high water bill, a damp patch or a loss of pressure can all mean a hidden leak. We narrow down where it is before opening a wall or floor, and include the making good in the quote." },
      { heading: "Drainage", text: "Slow or overflowing drains may be blocked, cracked, lifted by roots or laid without enough fall. The repair depends on which one it is, so we look for the cause first." },
      { heading: "Bathroom and kitchen plumbing", text: "Moving a basin, shower or sink means new supply and waste pipes. They are tested while they can still be seen, before the tiler or plasterer closes them in." },
    ],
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
    keywords: ["plumbers Cape Town", "plumbing Cape Town", "plumbers Bellville"],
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
