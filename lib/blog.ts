/**
 * Building guides. Write for a homeowner, not a contractor.
 * Links inside text use [words](/path). Price ranges are planning figures the business published in 2026: the owner must confirm any change.
 */
export type Section = { heading: string; text?: string[]; list?: string[]; ordered?: boolean };
export type BlogPost = { slug: string; title: string; description: string; service: string; published: string; updated: string; answer: string; sections: Section[] };

const updated = "2026-12-22";
export const blogPosts: BlogPost[] = [
  {
    slug: "cost-of-tiling-cape-town", title: "What does tiling cost in Cape Town?", service: "tiling", published: "2026-05-06", updated,
    description: "Planning prices per square metre for tiling in Cape Town, what pushes a quote up or down, and how to compare two tiling quotes fairly.",
    answer: "Plan for roughly R350 to R950 per square metre, supplied and fitted, for many home walls and floors. Natural stone, special trims and badly uneven floors cost more. This is a planning figure, not a quote.",
    sections: [
      { heading: "What changes the price", text: ["The tile itself is only part of the cost. Most of the difference between two quotes is in the preparation and the cutting."], list: ["Removing old tiles, and repairing the floor or wall underneath", "Levelling, which matters most with large tiles", "Waterproofing in showers and other wet areas", "Tile size and pattern: small mosaics and herringbone take longer", "Niches, mitred corners, trims and steps", "Stairs, lifts and parking at your building"] },
      { heading: "Why bathrooms cost more per square metre", text: ["A bathroom is small, but it has more corners, pipes and cuts than a living room. It also needs waterproofing that must dry before the tiles go on. Expect a higher rate than for an open floor, even with the same tile.", "If the shower leaks now, new tiles alone will not fix it. See [waterproofing](/services/waterproofing) first."] },
      { heading: "How to compare two quotes", list: ["Do both include removing the old tiles and taking the rubble away?", "Who supplies tiles, adhesive, grout and trims?", "Is waterproofing listed by area, or not mentioned?", "How much extra tile is allowed for cuts and breakages?", "What happens if the floor is found to be uneven?"] },
      { heading: "What to send for a price", text: ["Send the room sizes, photos of the present floor or walls, and the tile you have in mind. Read what our [tiling service](/services/tiling) includes, or the [tiling mistakes to avoid](/blog/tiling-mistakes-to-avoid)."] },
    ],
  },
  {
    slug: "painting-cost-cape-town", title: "What does painting cost in Cape Town?", service: "painting", published: "2026-08-26", updated,
    description: "Planning prices for painting a house in Cape Town, why preparation decides the cost, and what a good painting quote should list.",
    answer: "Plan for roughly R45 to R120 per square metre of wall once the preparation is known. High walls, difficult access, major repairs and special coatings can cost more. This is a planning figure, not a quote.",
    sections: [
      { heading: "What changes the price", text: ["Colour makes little difference. The condition of the wall makes a lot."], list: ["Cracks, loose plaster and flaking paint that must be repaired", "Damp or salt, which must be dealt with before painting", "Primer on new, powdery or stained walls", "Ceiling height, ladders and scaffolding", "Protecting floors and furniture while you live there", "The number of coats and the type of paint"] },
      { heading: "Outside walls near the sea", text: ["Salt, sun and wind wear out paint faster on exposed walls. Salt has to be washed off and rust removed first, or the new coat will lift. If you live near the coast, read what we check in [Table View](/locations/table-view) or [Muizenberg](/locations/muizenberg)."] },
      { heading: "How to compare two quotes", text: ["The cheapest quote often leaves out preparation. Ask for these points in writing."], list: ["Which repairs are included, and which are not", "Primer: where, and which product", "The paint brand and range, and the number of coats", "Ceilings, doors, frames, gutters and trims: in or out", "Scaffolding, protection and cleaning up"] },
      { heading: "What to send for a price", text: ["Send photos of each wall, close-ups of cracks or damp, and rough wall lengths and heights. See what our [painting service](/services/painting) includes. If other trades are coming too, plan painting last as part of your [renovation](/services/renovations)."] },
    ],
  },
  {
    slug: "paving-cost-per-square-metre-cape-town", title: "Paving cost per m² in Cape Town", service: "paving", published: "2026-08-26", updated,
    description: "Planning prices per square metre for driveway paving in Cape Town, what happens under the pavers, and the questions to ask before you accept a quote.",
    answer: "Plan for roughly R280 to R650 per square metre for a driveway once the base, the paver and the site are known. Deep digging, extra drainage and premium pavers cost more. This is a planning figure, not a quote.",
    sections: [
      { heading: "What changes the price", list: ["Breaking up and removing old paving or concrete", "How deep the ground must be dug out", "The thickness of the base: a driveway needs more than a garden path", "The paver, the pattern and the number of cuts", "Edges, kerbs, slopes and drains", "Whether a truck and a compactor can reach the site"] },
      { heading: "The part you cannot see matters most", text: ["Pavers sink when the layer underneath is too thin, too loose or washed out by water. Good paving starts with firm ground, a compacted base and solid edges that stop the pavers from spreading.", "The ground differs around Cape Town. Much of the Cape Flats and the coast is sandy, while clay is common around [Durbanville](/locations/durbanville). Each needs its own preparation."] },
      { heading: "How to compare two quotes", list: ["How deep will you dig, and where does the soil go?", "What base material is used, and how thick is it after compacting?", "How are the edges held in place?", "Where will the rainwater run?", "Is the paver thick enough for cars?"] },
      { heading: "What to send for a price", text: ["Send the length and width, photos of the area and the entrance, and what will drive over it. See what our [paving service](/services/paving) includes. For a raised or sloping area, a [timber deck](/services/decking-flooring) may suit better."] },
    ],
  },
  {
    slug: "plumbing-cost-cape-town", title: "What does a plumber cost in Cape Town?", service: "plumbing", published: "2026-08-26", updated,
    description: "How plumbing work is priced in Cape Town: call-out, labour, materials and repairs to walls or floors, plus what to know about plumbing certificates.",
    answer: "There is no honest single price. Team Edlick charges a call-out plus labour and materials. If a wall or floor must be opened to reach a pipe, closing it again is priced separately.",
    sections: [
      { heading: "What changes the price", list: ["Whether the fault can be seen, or has to be found first", "How easy it is to reach the pipe, valve or drain", "The parts and materials needed", "Opening and repairing walls, floors or tiles", "Whether it is one repair or part of a larger bathroom job"] },
      { heading: "How we look for a leak", text: ["We close off sections of pipe, test the pressure, and open the most likely place. We do not advertise specialist leak detection with cameras or listening equipment. If your job needs that, we will say so."] },
      { heading: "Certificates", text: ["Some plumbing work needs a certificate from a qualified, registered plumber. You also need a plumbing certificate for the City when you sell a home in Cape Town. Before work starts, ask who will sign the certificate and check that person's registration.", "The City of Cape Town and the Plumbing Industry Registration Board can tell you which rules apply to you."] },
      { heading: "What to do while you wait", list: ["Close the main water valve if water is running", "Switch off the geyser at the electricity board if it is leaking or the water is off", "Stay away from water near plugs and lights", "Take photos of the damage for your insurer"], text: ["These steps limit the damage from a leak."] },
      { heading: "What to send for a price", text: ["Send photos of the fault and any wet patches, and say when it started. See what our [plumbing service](/services/plumbing) includes, or plan it together with a full [renovation](/services/renovations)."] },
    ],
  },
  {
    slug: "waterproofing-cost-cape-town", title: "What does waterproofing cost in Cape Town?", service: "waterproofing", published: "2026-08-26", updated,
    description: "Planning prices per square metre for waterproofing flat roofs and balconies in Cape Town, what affects the cost, and how to compare quotes.",
    answer: "Plan for roughly R180 to R450 per square metre for a slab that is easy to reach, before any tiles or screed go back on top. Failed surfaces and complicated edges cost more. This is a planning figure, not a quote.",
    sections: [
      { heading: "What changes the price", list: ["Whether the old layer can stay or must be stripped off", "Cracks, hollows and places where water stands", "The number of outlets, pipes, corners and door thresholds", "The system: a painted-on liquid or a sheet melted or glued down", "Tiles or screed that must be removed and replaced", "Height, access and people living below"] },
      { heading: "Find the source first", text: ["Water often travels before it shows. A stain on the ceiling may start several metres away, at a wall, a gutter or a pipe. Coating the nearest patch can waste your money. The first step is to find where the water gets in."] },
      { heading: "When to do it", text: ["Most systems need a dry surface. In Cape Town that makes summer and autumn the easiest time for roofs and balconies. Do not wait for the first winter storm, when everyone else is calling too."] },
      { heading: "How to compare two quotes", list: ["Which product or system, and how many layers?", "How are edges, outlets and pipes sealed?", "Is the slope corrected so that water runs off?", "Will the work be tested or inspected before it is covered?", "Who replaces the tiles or screed?"] },
      { heading: "What to send for a price", text: ["Send photos from above and below, the rough size, and when the leak appears. See what our [waterproofing service](/services/waterproofing) includes. If tiles are going on top, plan the [tiling](/services/tiling) at the same time."] },
    ],
  },
  {
    slug: "bathroom-renovation-cost-south-africa", title: "What does a bathroom renovation cost?", service: "renovations", published: "2026-05-06", updated,
    description: "What makes a bathroom renovation cheap or expensive in South Africa, the costs people forget, and how to set a budget before you ask for quotes.",
    answer: "It depends mostly on whether pipes and walls move. Keeping the toilet, shower and basin where they are is the best way to save. We price each bathroom after seeing it, because two rooms of the same size can differ widely.",
    sections: [
      { heading: "Three sizes of job", list: ["Refresh: new taps, paint, mirror and accessories. The tiles and pipes stay.", "Replace: new tiles, waterproofing, toilet, basin and shower in the same places.", "Rebuild: walls, doors or pipes move. This may need plans, an engineer and more time."] },
      { heading: "Costs people forget", list: ["Taking out the old bathroom and removing the rubble", "Old pipes that should be replaced while the wall is open", "Rotten timber or damp plaster behind the tiles", "Electrical work, which needs a registered electrician", "Shower glass, which is usually measured after tiling and takes time to make", "Somewhere else to wash if you have only one bathroom"] },
      { heading: "How to protect your budget", text: ["Choose the tiles, taps and toilet before work starts. Late choices cause most delays. Keep part of the budget aside for what is found behind the old tiles.", "Ask for one quote that covers [plumbing](/services/plumbing), [waterproofing](/services/waterproofing) and [tiling](/services/tiling). When three people quote separately, the work between them is easily missed."] },
      { heading: "What to send for a price", text: ["Send photos from each corner, the room size, and a list of what stays and what goes. See what our [renovation service](/services/renovations) includes."] },
    ],
  },
  {
    slug: "how-long-does-renovation-take", title: "How long does a home renovation take?", service: "renovations", published: "2026-05-06", updated,
    description: "Why a bathroom with a few days of work can take weeks, what causes delays in a home renovation, and how to plan if you live in the house.",
    answer: "A bathroom may need 3 to 10 working days, spread over 2 to 5 weeks. The extra time is for drying, deliveries and checks. Bigger projects depend on the drawings, approvals and the number of trades.",
    sections: [
      { heading: "Why it takes longer than the work itself", list: ["Waterproofing, screed and plaster must dry before the next step", "Shower glass, cupboards and special tiles are made or ordered", "Pipes and waterproofing should be checked before they are covered", "Approved plans, where they are needed, come before building starts"] },
      { heading: "The usual order", ordered: true, list: ["Agree on the design, the products and the price", "Get any plans and permissions approved", "Strip out", "Building work, pipes and wiring", "Plaster, screed and waterproofing", "Tiles and floors", "Cupboards, glass and fittings", "Paint, cleaning and a final walk-through"] },
      { heading: "What causes delays", list: ["Changing your mind after work has started", "Products that are out of stock", "Damp, old pipes or weak floors found on the way", "Rain, for roofs and outside work", "The builders' holiday, from mid-December to early January"] },
      { heading: "Living in the house while we work", text: ["Plan for dust, noise and hours without water. Agree on working times, which toilet you can use and where materials will stand. If there are small children or someone is ill, moving out for the noisy part may be easier.", "Afterwards you may want a specialist clean. Shalean Cleaning Services is a separate business that [does cleaning after building work](/partners/shalean-cleaning-services)."] },
      { heading: "Ask us for a programme", text: ["Tell us what you want to change and any date you have to meet. We will say honestly whether it can be done. Start with [renovations](/services/renovations) or [construction](/services/construction)."] },
    ],
  },
  {
    slug: "tiling-mistakes-to-avoid", title: "7 tiling mistakes and how to avoid them", service: "tiling", published: "2026-05-06", updated,
    description: "Seven common tiling mistakes that lead to cracked, loose or leaking tiles, and what to check before, during and after the work.",
    answer: "Most tiling problems start before the first tile is laid. A flat base, dry waterproofing and a planned layout prevent most of them.",
    sections: [
      { heading: "The seven mistakes", ordered: true, list: ["Tiling over an uneven floor. Large tiles will rock, crack or stand proud at the edges. Check with a long, straight edge first.", "Covering waterproofing too soon. Let it dry, and have it checked before any tile goes on.", "Using the wrong adhesive. Outdoor areas, showers and large porcelain tiles each need a suitable product.", "Leaving out movement joints. Big or sunny floors expand. Without soft joints, tiles can lift.", "Starting without a layout. You end up with thin strips at the door or lines that miss the shower niche.", "Walking on it or grouting too early. Follow the drying time on the packet, even when you are in a hurry.", "Forgetting the details in the quote. Trims, niches, corners and slopes all take time and must be priced."] },
      { heading: "Check these before you pay", list: ["Tap the tiles: a hollow sound can mean poor contact underneath", "Look along the floor in low light for raised edges", "Run the shower and see that all the water reaches the drain", "Check that joints in corners are flexible sealant, not hard grout"] },
      { heading: "Planning a tiling job?", text: ["See what our [tiling service](/services/tiling) includes, or read [what tiling costs in Cape Town](/blog/cost-of-tiling-cape-town)."] },
    ],
  },
  {
    slug: "best-flooring-options-south-africa", title: "Best flooring for South African homes", service: "decking-flooring", published: "2026-05-06", updated,
    description: "Tiles, laminate, vinyl, engineered wood and decking compared for South African homes: which floor suits which room, and what to check first.",
    answer: "Tiles suit wet rooms and busy areas. Vinyl is a good all-rounder. Laminate suits dry bedrooms and living rooms. Engineered wood gives a real timber surface but needs more care.",
    sections: [
      { heading: "Which floor for which room", list: ["Bathroom and laundry: tiles, on proper waterproofing", "Kitchen: tiles or a vinyl made for kitchens", "Living room and passage: tiles, vinyl or engineered wood", "Bedroom: laminate, vinyl or engineered wood", "Patio: outdoor pavers, outdoor tiles with grip, or a deck"] },
      { heading: "The climate where you live", text: ["Near the coast, damp air and wet winters are the main concern. Timber and laminate need a dry base and a gap at the walls so that they can expand. Inland and on the Highveld, dry winters can shrink timber and open gaps.", "Strong sun through big windows fades some floors anywhere in the country. Ask the supplier about it before you choose."] },
      { heading: "Check the base first", text: ["Every floor is only as good as what lies under it. The base must be dry, flat and solid. A damp concrete floor will ruin laminate and lift vinyl, so find the cause of the [damp](/services/waterproofing) first."] },
      { heading: "Outside: deck or paving?", text: ["A deck suits a sloping garden or a view. Paving suits cars and level ground, and needs less upkeep. Near the sea, a deck needs fixings that resist rust. Compare our [decking and flooring](/services/decking-flooring) and [paving](/services/paving) services."] },
      { heading: "What to send for a price", text: ["Send the room sizes, photos of the present floor, and whether you want it removed. Tell us about pets, children and any damp."] },
    ],
  },
];
