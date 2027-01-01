import type { Faq } from "./services";

/**
 * Area pages. Each one describes what is different about building there: ground, weather, age and type of homes, and rules.
 * Do not add an area by copying another and changing the name, and do not claim finished work in an area without a real project.
 */
export type Area = {
  slug: string; name: string; region: Region; includes: string[];
  description: string; lead: string; about: string; checks: string[];
  jobs: { service: string; why: string }[];
  /** Questions that only make sense for this area. */
  faqs?: Faq[];
};
export const regions = ["Northern suburbs", "West Coast", "City and Atlantic Seaboard", "Southern suburbs and False Bay", "Cape Flats", "Helderberg"] as const;
export type Region = (typeof regions)[number];

export const areas: Area[] = [
  {
    slug: "bellville", name: "Bellville", region: "Northern suburbs", includes: ["Boston", "Oakdale", "Loevenstein", "Welgemoed", "Tyger Valley"],
    description: "Construction company based in Postma Street, Bellville. Builders for extensions, renovations, tiling, painting, paving and plumbing, quoted for your property.",
    lead: "We are a construction company with our office in Postma Street, Bellville. We quote for homes and business premises here and in the surrounding northern suburbs.",
    about: "Bellville mixes older family homes around Boston and Oakdale with offices, shops and flats closer to Voortrekker Road and Tyger Valley. There is no flat Bellville rate, because two similar houses can need very different preparation.",
    checks: ["Whether the work is in a home, a flat or a working business", "Access, parking, loading and working hours", "The condition of plaster, floors and pipes behind older finishes", "Whether several trades are involved"],
    jobs: [{ service: "renovations", why: "Opening up and updating older family homes, one stage at a time." }, { service: "painting", why: "Exterior and interior repaints for homes and business premises." }, { service: "paving", why: "Driveways and parking areas that have sunk or lifted." }],
    faqs: [
      { question: "Where is your office in Bellville?", answer: "At 17 Postma Street, Bellville. For a quote it is usually quicker to send photos and the address of the property first, so we can tell you whether a site visit is needed." },
      { question: "Do you take on small building jobs in Bellville?", answer: "Yes, we quote for single trades such as painting, tiling or paving as well as larger building work. Tell us everything you want done, because small jobs at the same address often cost less when they are planned together." },
      { question: "Can you work in a shop or office that stays open?", answer: "Often, yes. Noisy or dusty work can be planned outside trading hours or done one section at a time. We need to know your hours, parking and access before we price it." },
    ],
  },
  {
    slug: "durbanville", name: "Durbanville", region: "Northern suburbs", includes: ["Sonstraal Heights", "Vierlanden", "Aurora", "Pinehurst", "Uitzicht"],
    description: "Building, renovation, paving and waterproofing quotes in Durbanville. How sloping plots, clay-rich ground and estate rules affect the work and the price.",
    lead: "Extensions, renovations and outdoor work for Durbanville homes, from established streets to security estates.",
    about: "Many Durbanville homes stand on sloping ground with clay-rich soil. Clay swells in wet winters and shrinks in dry summers, which can crack walls and move paving. We look at drainage and movement before we price a repair, so that the crack is not simply filled and painted.",
    checks: ["Cracks: old and stable, or still moving", "Where rainwater runs on a sloping plot", "Estate or homeowners' association rules on hours, deliveries and finishes", "How new brickwork will join the existing house"],
    jobs: [{ service: "construction", why: "Extra rooms, garages and boundary walls on established plots." }, { service: "paving", why: "Driveways on a slope need solid edges and drainage." }, { service: "decking-flooring", why: "Timber decks that make a sloping garden usable." }],
  },
  {
    slug: "brackenfell", name: "Brackenfell", region: "Northern suburbs", includes: ["Protea Heights", "Vredekloof", "Sonkring", "Arauna", "Northpine"],
    description: "Building team for Brackenfell homes: extra rooms, garage conversions, bathrooms, tiling and paving. See what we check and what to send for a written quote.",
    lead: "Family homes that need more space, a better bathroom or a driveway that lasts.",
    about: "Much of Brackenfell is freestanding family housing built in the last few decades. The structure is often sound while the bathrooms, roof coverings and paving reach the end of their life at about the same time. It can cost less to plan those jobs together than to open the same areas twice.",
    checks: ["What the approved plans show, if you are adding or converting a room", "The age of the bathroom waterproofing and pipes", "Whether garage floors and slabs are level and dry enough to finish", "Space on the plot for materials"],
    jobs: [{ service: "construction", why: "Added bedrooms, covered patios and garage conversions." }, { service: "tiling", why: "Bathrooms and open-plan floors." }, { service: "paving", why: "Driveways and side access for another vehicle." }],
  },
  {
    slug: "kraaifontein", name: "Kraaifontein", region: "Northern suburbs", includes: ["Windsor Park", "Scottsdene", "Bonnie Brae", "Joostenbergvlakte", "Buh-Rein Estate"],
    description: "Kraaifontein building work: room additions, boundary walls, plastering, painting and paving. What to have ready before you ask Team Edlick for a quote.",
    lead: "Room additions, boundary walls and finishing work, planned to fit how you want to phase the job.",
    about: "Kraaifontein ranges from older houses near the station to newer estates and smallholdings on the edge of the city. On large projects we can price the work in stages, so that each stage leaves the house weathertight and usable before the next begins.",
    checks: ["Which stage must come first, and what can wait", "Existing foundations, if you want to build on top or alongside", "Boundary lines before a wall is built", "Open, windy sites where fresh plaster dries too quickly"],
    jobs: [{ service: "construction", why: "Room additions and boundary walls." }, { service: "painting", why: "Sealing and coating new or weathered plaster." }, { service: "plumbing", why: "Drainage and water supply for an added bathroom or kitchen." }],
  },
  {
    slug: "kuils-river", name: "Kuils River", region: "Northern suburbs", includes: ["Highbury", "Soneike", "Sarepta", "Zevenwacht", "Haasendal"],
    description: "Builders in Kuils River, Soneike and Haasendal for renovations, extensions, damp repairs, drainage, tiling and paving, on low-lying streets and hillside plots.",
    lead: "Builders for homes across Kuils River, from low-lying streets near the river to Soneike, Haasendal and the hillside plots at Zevenwacht.",
    about: "The ground changes quickly here. Close to the river, water can stand after heavy rain and keep walls and floors damp from below. Up the hill, the problem is water running down onto the house. The repair is different in each case, so the first visit is about where the water comes from.",
    checks: ["Signs of damp at skirting height and under floor coverings", "Yard levels compared with the floor inside", "Where gutters and downpipes discharge", "Retaining walls and steps on sloping plots"],
    jobs: [{ service: "waterproofing", why: "Finding the source of damp before any repainting." }, { service: "plumbing", why: "Stormwater and drainage pipes that carry water away from the house." }, { service: "tiling", why: "New floors, once the base is dry and level." }],
    faqs: [
      { question: "Do your builders work in Soneike and Haasendal?", answer: "Yes. We quote throughout Kuils River, including Soneike, Haasendal, Highbury, Sarepta and Zevenwacht. If your home is in an estate, send us the building rules with your photos, because they can limit hours, deliveries and finishes." },
      { question: "Why do the walls of my Kuils River house get damp in winter?", answer: "On low ground near the river, rainwater can stand against the house or rise from below. On a slope, it may be running down onto the wall. Yard levels, gutters and the damp-proof course all need checking before the wall is sealed or painted." },
      { question: "Can you add a room to a house on a sloping plot?", answer: "Usually, but the slope changes the foundations, the drainage and sometimes calls for a retaining wall. Approved plans and an engineer's input come first, and they affect the price more than the finishes do." },
    ],
  },
  {
    slug: "parow", name: "Parow", region: "Northern suburbs", includes: ["Parow North", "Plattekloof", "Panorama", "Churchill Estate", "Ravensmead"],
    description: "Renovation and building contractor for Parow and Panorama. Updating older homes, business premises on Voortrekker Road, plus tiling, painting and waterproofing.",
    lead: "Older homes, flats and business premises between Voortrekker Road and Panorama.",
    about: "Parow has many solid older houses with timber floors, separate kitchens and pipes that have been patched over the years. Removing a wall is often the main request. A wall that carries the roof needs an engineer's design and approved plans first, and we will tell you so before you budget.",
    checks: ["Which walls carry the roof or a floor above", "Old water pipes that should be replaced while walls are open", "Timber floors: repair, level or replace", "Trading hours, dust and access for business premises"],
    jobs: [{ service: "renovations", why: "Opening kitchens and living rooms in older homes." }, { service: "plumbing", why: "Replacing tired pipework before new finishes go on." }, { service: "painting", why: "Shopfronts, offices and house exteriors." }],
    faqs: [
      { question: "Can I remove a wall in an older Parow house?", answer: "Many people want to open up the kitchen. First we need to know whether the wall carries the roof. If it does, an engineer designs the support and plans must be approved before the wall comes out." },
      { question: "Should old water pipes be replaced during a renovation?", answer: "If walls or floors are already open, it is worth checking. Replacing worn pipes at that stage costs far less than breaking new tiles later." },
    ],
  },
  {
    slug: "goodwood", name: "Goodwood", region: "Northern suburbs", includes: ["Edgemead", "Monte Vista", "Bothasig", "Thornton", "Ruyterwacht"],
    description: "Goodwood, Edgemead and Monte Vista building work: kitchens, bathrooms, roofs, floors and paving for established homes, with a written quote for each job.",
    lead: "Kitchens, bathrooms, roofs and floors in Goodwood, Edgemead and Monte Vista.",
    about: "These are established neighbourhoods where many houses have been added to more than once. A back room or enclosed patio may have a flat roof, a different floor level or thinner walls than the main house. Leaks usually start where the old and new parts meet.",
    checks: ["The joint between the original house and later additions", "Flat roofs over enclosed patios and back rooms", "Changes in floor level before tiling through", "Whether earlier additions are on the approved plans"],
    jobs: [{ service: "waterproofing", why: "Flat roofs and the joints around additions." }, { service: "tiling", why: "One continuous floor across old and new rooms." }, { service: "renovations", why: "Kitchens and bathrooms from strip-out to finish." }],
  },
  {
    slug: "milnerton", name: "Milnerton", region: "West Coast", includes: ["Century City", "Royal Ascot", "Woodbridge Island", "Tijgerhof", "Rugby"],
    description: "Milnerton building, balcony waterproofing, painting and tiling. What salt air near the lagoon and complex rules in Century City mean for your quote.",
    lead: "Houses near the lagoon, and flats and offices around Century City.",
    about: "Salt air close to the lagoon and beachfront rusts ordinary fixings and gets behind paint on poorly prepared walls. In flats and complexes, the balcony or roof may belong to the body corporate rather than to you, so permission comes before the price.",
    checks: ["Rust stains around fixings, lintels and balustrades", "Who is responsible: owner or body corporate", "Lift use, parking and permitted hours in complexes", "Balcony falls and outlets before retiling"],
    jobs: [{ service: "waterproofing", why: "Balconies above occupied rooms." }, { service: "painting", why: "Exterior walls exposed to salt and wind." }, { service: "tiling", why: "Bathrooms and balconies in flats." }],
  },
  {
    slug: "table-view", name: "Table View", region: "West Coast", includes: ["Bloubergstrand", "Parklands", "Sunningdale", "Big Bay", "West Beach"],
    description: "Table View, Blouberg and Parklands building work: weatherproof painting, decks, paving on sandy ground and home extensions near the coast.",
    lead: "Homes that take the full force of the south-easter, from Blouberg beachfront to Parklands.",
    about: "Wind, blown sand and salt are the main enemies along this coast. Paint wears faster on the windward side, timber dries out and fixings corrode. The ground is mostly sand, which drains well but washes out from under paving if the edges are not held.",
    checks: ["Which walls face the wind and need more preparation", "Fixings and timber suited to salt air", "Edge restraints and compacted layers under paving on sand", "Sand and wind on the days when coatings are applied"],
    jobs: [{ service: "painting", why: "Preparation and coatings chosen for exposed walls." }, { service: "decking-flooring", why: "Decks with fixings that suit the coast." }, { service: "paving", why: "Driveways and patios that hold on sandy ground." }],
  },
  {
    slug: "city-bowl", name: "Cape Town City Bowl", region: "City and Atlantic Seaboard", includes: ["Gardens", "Tamboerskloof", "Oranjezicht", "Vredehoek", "Bo-Kaap"],
    description: "Renovations in the City Bowl, from Gardens to Bo-Kaap. How heritage rules, narrow streets, steep plots and shared walls affect building work and cost.",
    lead: "Period homes, flats and offices on the slopes between the city and Table Mountain.",
    about: "Many buildings in the City Bowl are more than 60 years old, and some streets fall in a heritage area. Changing them can need a heritage permit as well as approved plans. Narrow, steep streets also affect cost: a delivery that takes ten minutes elsewhere may need carrying by hand here.",
    checks: ["The age of the building and whether it is in a heritage area", "Where a truck or skip can legally stand", "Soft old brick and lime plaster that ordinary cement can damage", "Water running off the slope behind the house"],
    jobs: [{ service: "renovations", why: "Updating period homes without losing their character." }, { service: "waterproofing", why: "Parapets, flat roofs and walls set into the slope." }, { service: "decking-flooring", why: "Restoring or replacing timber floors." }],
  },
  {
    slug: "sea-point", name: "Sea Point", region: "City and Atlantic Seaboard", includes: ["Green Point", "Three Anchor Bay", "Mouille Point", "Fresnaye", "Bantry Bay"],
    description: "Flat renovations in Sea Point and Green Point: bathrooms, kitchens, balconies and painting, planned around body corporate rules, lifts and parking.",
    lead: "Flat renovations and balcony repairs, planned around neighbours, lifts and body corporate rules.",
    about: "Most jobs in Sea Point happen in an apartment block with people living above, below and next door. Good planning matters as much as good tiling: water shut-off times, protecting the lift, taking rubble down and noisy work inside the permitted hours.",
    checks: ["Written approval from the body corporate or trustees", "How and when the water can be turned off", "Bathroom waterproofing above another person's home", "Salt damage to balcony slabs and balustrades"],
    jobs: [{ service: "tiling", why: "Bathroom and kitchen refits in flats." }, { service: "waterproofing", why: "Showers and balconies above other homes." }, { service: "renovations", why: "Complete flat refits, one trade after the next." }],
  },
  {
    slug: "camps-bay", name: "Camps Bay", region: "City and Atlantic Seaboard", includes: ["Bakoven", "Clifton", "Llandudno"],
    description: "Building and finishing work in Camps Bay, Clifton and Bakoven. What steep plots, strong wind and salt spray mean for decks, waterproofing and paint.",
    lead: "Decks, terraces and exteriors on steep plots that face the sea.",
    about: "Homes here step down the mountain, so roofs become terraces and walls hold back the slope. A terrace that leaks is leaking into a room. Wind can also stop work at height for days in summer, and we would rather plan for that than promise a date that depends on calm weather.",
    checks: ["Terrace build-up: falls, outlets, membrane and door thresholds", "Access by stairs, and whether materials must be hoisted", "Damp on walls built against the slope", "Wind exposure when planning scaffolding"],
    jobs: [{ service: "decking-flooring", why: "Timber and composite decks with a coastal specification." }, { service: "waterproofing", why: "Terraces and roof slabs above living space." }, { service: "painting", why: "Exteriors exposed to sun, salt and wind." }],
  },
  {
    slug: "hout-bay", name: "Hout Bay", region: "City and Atlantic Seaboard", includes: ["Imizamo Yethu", "Hangberg", "Tierboskloof", "Scott Estate", "Ruyteplaats"],
    description: "Hout Bay building team for roofs, damp, decks, extensions and drainage. How the valley's winter rain, trees and sloping plots affect a building project.",
    lead: "Homes in the valley, on the slopes and close to the harbour.",
    about: "Hout Bay is closed in by mountains, and shaded south-facing slopes stay wet well after the rain has stopped. Moss, blocked gutters and damp timber are common there. Closer to the beach, wind and salt take over as the main concern.",
    checks: ["Shaded walls and roofs that never dry fully", "Gutters and valleys under trees", "Timber that is soft or black at the joints", "Run-off from the plot above yours"],
    jobs: [{ service: "waterproofing", why: "Roofs, valleys and shaded walls." }, { service: "decking-flooring", why: "Repairing or replacing weathered decks." }, { service: "construction", why: "Extensions and retaining walls on sloping plots." }],
  },
  {
    slug: "woodstock", name: "Woodstock", region: "City and Atlantic Seaboard", includes: ["Salt River", "Observatory", "University Estate", "Walmer Estate"],
    description: "Renovating Victorian and semi-detached homes in Woodstock, Salt River and Observatory: damp, shared walls, timber floors, heritage permits and small sites.",
    lead: "Victorian cottages, semi-detached houses and converted workshops.",
    about: "Terraced and semi-detached houses share walls and often share roofs, gutters and drains with the neighbour. Work on your side can affect theirs. Several streets in Woodstock and Observatory are heritage areas, so street-facing changes such as windows, verandas and boundary walls may need permission.",
    checks: ["Shared walls, box gutters and drains", "Rising damp in walls with no damp-proof course", "Timber floors and the ventilation underneath them", "Heritage approval for changes seen from the street"],
    jobs: [{ service: "renovations", why: "Bringing old layouts up to date." }, { service: "waterproofing", why: "Box gutters, parapets and damp walls." }, { service: "painting", why: "Breathable coatings for old plaster and timber." }],
  },
  {
    slug: "pinelands", name: "Pinelands", region: "Southern suburbs and False Bay", includes: ["Maitland", "Ndabeni", "Mowbray", "Rosebank"],
    description: "Careful renovation work in Pinelands, Cape Town's garden city: older homes, thatch, mature trees and heritage approval, plus paving, painting and tiling.",
    lead: "Renovation and repair for homes in South Africa's first garden city.",
    about: "Pinelands was laid out from 1919 and still has thatched houses from its early years. The Mead and Meadway are formally protected, and many other homes are old enough to need a heritage permit for changes. Mature trees are part of the suburb too, and their roots find paving and drains.",
    checks: ["Heritage status before any design is final", "Hot work, such as torch-on waterproofing, must be kept away from thatch", "Tree roots under paving, walls and drains", "Matching existing brick, plaster and joinery"],
    jobs: [{ service: "renovations", why: "Updating kitchens and bathrooms in older homes." }, { service: "paving", why: "Relaying paths and driveways lifted by roots." }, { service: "plumbing", why: "Drains that are cracked or blocked by roots." }],
  },
  {
    slug: "claremont", name: "Claremont", region: "Southern suburbs and False Bay", includes: ["Newlands", "Rondebosch", "Kenilworth", "Harfield Village", "Lansdowne"],
    description: "Builders in Claremont, Newlands and Rondebosch for renovations, extensions, roof and damp repairs, planned around heavy winter rain and tight cottage plots.",
    lead: "Builders for houses, cottages and flats in Claremont, Newlands, Rondebosch, Kenilworth and Harfield Village.",
    about: "Newlands is known as the wettest suburb in the country, and rainfall drops quickly as you move away from the mountain. Roof and exterior work close to the slopes is best planned for the drier months. Harfield Village cottages are small and close together, so storage and access need thought.",
    checks: ["Roof valleys, chimneys and gutters before winter", "Moss and damp on shaded southern walls", "Room to store materials on small cottage plots", "Trees, tight driveways and shared access"],
    jobs: [{ service: "waterproofing", why: "Roof and wall repairs before the winter rain." }, { service: "renovations", why: "Cottage and family-home refits." }, { service: "construction", why: "Extensions planned around the wet season." }],
    faqs: [
      { question: "When is the best time for building work in Claremont?", answer: "Roofs, exterior walls and foundations are easier in the drier months, roughly October to April, because this side of the mountain gets heavy winter rain. Kitchens, bathrooms and other indoor work can go on all year." },
      { question: "Can you renovate a small Harfield Village cottage?", answer: "Yes. The work itself is often simple. The space is not, so we plan where materials and rubble will go, how deliveries get in, and how the shared walls are protected." },
      { question: "Do I need permission to change an older house in Claremont?", answer: "Buildings older than 60 years generally need a heritage permit before they are altered, and many changes also need approved building plans. Check both before the design is final, as they can take time." },
    ],
  },
  {
    slug: "constantia", name: "Constantia", region: "Southern suburbs and False Bay", includes: ["Bergvliet", "Meadowridge", "Tokai", "Bishopscourt", "Kirstenhof"],
    description: "Constantia, Bergvliet and Tokai building work: extensions, long driveways, patios, decks and drainage for larger, tree-lined properties.",
    lead: "Extensions, driveways and outdoor spaces on larger, tree-lined properties.",
    about: "Large plots bring large surfaces: long driveways, wide roofs and big patios. Small mistakes in falls and drainage add up over that distance. Streams and wet ground run through parts of the valley, so we ask about winter conditions even when we visit in summer.",
    checks: ["Where the ground is wet in July, not only in January", "Falls and drainage across long driveways", "Tree roots, leaves and shade", "Keeping the house secure and usable during the work"],
    jobs: [{ service: "paving", why: "Long driveways and patios with proper drainage." }, { service: "construction", why: "Extra rooms, garages and outbuildings." }, { service: "decking-flooring", why: "Decks and indoor floors for family living." }],
  },
  {
    slug: "plumstead", name: "Plumstead", region: "Southern suburbs and False Bay", includes: ["Wynberg", "Diep River", "Ottery", "Southfield", "Retreat"],
    description: "Plumstead, Wynberg and Diep River renovations: older bungalows, metal roofs, timber floors, kitchens and bathrooms, with each trade in the right order.",
    lead: "Older bungalows and family homes in Plumstead, Wynberg, Diep River and Southfield.",
    about: "Many houses in this part of the city date from before or just after the Second World War. High ceilings, timber floors and metal roofs are worth keeping. Wiring, pipes and damp-proofing from the same period often are not. Part of Wynberg is also a heritage area.",
    checks: ["Rust and loose fixings on metal roof sheets", "Bouncy or sloping timber floors", "Old wiring, which a registered electrician must assess", "The age of the house and any heritage rules"],
    jobs: [{ service: "renovations", why: "Kitchens and bathrooms that suit an older home." }, { service: "painting", why: "Metal roofs, timber windows and old plaster." }, { service: "plumbing", why: "Replacing old supply and waste pipes." }],
  },
  {
    slug: "muizenberg", name: "Muizenberg", region: "Southern suburbs and False Bay", includes: ["Lakeside", "Marina da Gama", "St James", "Kalk Bay", "Capricorn"],
    description: "Muizenberg and Kalk Bay building repairs: rust, salt damp, balconies, heritage homes and waterside properties. What to check before you repaint.",
    lead: "Seaside cottages, flats and waterside homes from Marina da Gama to Kalk Bay.",
    about: "False Bay air carries salt into brick, concrete and steel. Bubbling paint and cracked concrete near a balcony edge usually mean something is rusting behind the surface. Painting over it hides the problem for one season. Muizenberg, St James and Kalk Bay also have protected heritage streets.",
    checks: ["Cracked or hollow concrete around steel", "White salt deposits on walls before painting", "Heritage limits on windows, verandas and colours", "High groundwater beside the vlei and the marina"],
    jobs: [{ service: "painting", why: "Proper removal of rust and salt before coating." }, { service: "waterproofing", why: "Balconies, parapets and damp walls." }, { service: "renovations", why: "Older seaside homes and flats." }],
  },
  {
    slug: "fish-hoek", name: "Fish Hoek", region: "Southern suburbs and False Bay", includes: ["Kommetjie", "Noordhoek", "Sun Valley", "Simon's Town", "Capri"],
    description: "Building and maintenance in Fish Hoek, Noordhoek, Kommetjie and Simon's Town: painting, decks, paving on sand and extensions in the far south.",
    lead: "Homes in the far south, from Fish Hoek and Simon's Town to Noordhoek and Kommetjie.",
    about: "The far south has only a few roads in and out, so forgotten materials cost half a day. We make a full list and group visits before starting. The valley floor is sandy and open to wind from both sides of the peninsula, which affects paving, plaster and paint.",
    checks: ["A complete materials list before the first delivery", "Loose sand under paving and new footings", "Corroded roof screws, gutters and hinges", "Hillside access in Simon's Town and Capri"],
    jobs: [{ service: "decking-flooring", why: "Decks that stand up to sun, wind and salt." }, { service: "paving", why: "Patios and driveways on sandy ground." }, { service: "painting", why: "Roofs and walls facing the sea wind." }],
  },
  {
    slug: "athlone", name: "Athlone", region: "Cape Flats", includes: ["Rylands", "Gatesville", "Crawford", "Hanover Park", "Belgravia"],
    description: "Athlone, Rylands and Crawford building work: second storeys, extended family homes, damp repairs, tiling and shops, with plans and approvals discussed first.",
    lead: "Growing family homes and business premises in Athlone, Rylands and Crawford.",
    about: "When a family needs more space on a small plot, the choice is often to build up or fill the yard. Building up depends on whether the existing walls and foundations can carry another floor, which an engineer has to confirm. We talk about that first, because it changes the whole budget.",
    checks: ["An engineer's view before adding a storey", "Building lines and approved plans", "Damp at floor level in the wet months", "Keeping the family or business running during the work"],
    jobs: [{ service: "construction", why: "Extra rooms and storeys for larger households." }, { service: "tiling", why: "Hard-wearing floors for homes and shops." }, { service: "waterproofing", why: "Flat concrete roofs and damp walls." }],
  },
  {
    slug: "mitchells-plain", name: "Mitchells Plain", region: "Cape Flats", includes: ["Rocklands", "Westridge", "Portlands", "Strandfontein", "Weltevreden Valley"],
    description: "Builders in Mitchells Plain for extra rooms, bathrooms, boundary walls, damp repairs, painting and tiling. What sandy ground and shared walls mean for your job.",
    lead: "Builders for extra rooms, better bathrooms and solid boundary walls in Mitchells Plain and Strandfontein.",
    about: "Most of Mitchells Plain was built from the 1970s, with many semi-detached and terraced homes. The ground is sand, and groundwater rises in winter. New footings need firm, compacted ground, and an extension beside a shared wall must be tied in properly, or it will crack along the join.",
    checks: ["Compaction and depth of footings in sand", "The shared wall and your neighbour's side", "Damp that appears every winter", "Which approved plans exist for earlier additions"],
    jobs: [{ service: "construction", why: "Added rooms, garages and boundary walls." }, { service: "tiling", why: "Bathrooms, kitchens and living areas." }, { service: "painting", why: "Exterior walls worn by wind-blown sand." }],
    faqs: [
      { question: "Can I build an extra room in Mitchells Plain in stages?", answer: "Yes. We can quote for the foundations, walls, roof and finishes as separate stages. Each stage should leave the work safe and protected from rain before you pause." },
      { question: "Do I need approved plans for an extra room?", answer: "Yes, an added room needs building plans approved by the City of Cape Town before work starts. If earlier additions were never approved, sort that out first, because it can hold up the new plans." },
      { question: "My house shares a wall with the neighbour. Can I still extend?", answer: "Usually. The new work has to be tied in properly and the shared wall protected. Tell your neighbour early, especially if we need access from their side." },
    ],
  },
  {
    slug: "khayelitsha", name: "Khayelitsha", region: "Cape Flats", includes: ["Harare", "Site B", "Ilitha Park", "Makhaza", "Mandela Park"],
    description: "Building work in Khayelitsha: extending a house, adding rental rooms, plaster, roofs and drainage, priced in stages with a clear written quote.",
    lead: "Extending a house, adding rooms or finishing what was started, priced one stage at a time.",
    about: "Many homes in Khayelitsha are built in stages as money allows. We can quote for one stage, such as foundations, walls or roof, and say what must be finished before you pause. The area is low and sandy with a high winter water table, so floor levels and drainage come first.",
    checks: ["Floor height above the yard, so winter water stays out", "The condition of foundations and walls already built", "Plans and approval before rooms are added", "Safe storage and delivery of materials"],
    jobs: [{ service: "construction", why: "Rooms and extensions, built in planned stages." }, { service: "plumbing", why: "Drains and water for added bathrooms." }, { service: "painting", why: "Plaster and paint to protect blockwork." }],
  },
  {
    slug: "somerset-west", name: "Somerset West", region: "Helderberg", includes: ["Helderberg Estate", "Heldervue", "Sir Lowry's Pass Village", "Firgrove", "Croydon"],
    description: "Builders in Somerset West for renovations, extensions, patios, decks and paving, in estates and on mountain-side plots, with wind and slopes considered early.",
    lead: "Builders for homes below the Helderberg, from established streets to security estates.",
    about: "Homes on the Helderberg slopes catch strong gusts coming over the mountains, and the plots are steep in places. Roof edges, pergolas and freestanding walls need proper fixing and foundations. In estates, the design rules may decide roof type, colour and paving before you do.",
    checks: ["Fixings for roofs, pergolas and screens in strong wind", "Retaining walls and drainage behind them", "Estate design rules and contractor registration", "Travel and delivery time, planned into the programme"],
    jobs: [{ service: "construction", why: "Extensions, garages and covered patios." }, { service: "decking-flooring", why: "Decks on sloping gardens." }, { service: "paving", why: "Driveways and patios with drainage." }],
    faqs: [
      { question: "Do you work in Somerset West security estates?", answer: "Yes, subject to the estate's rules. Many estates register contractors, limit working hours and approve materials and colours. Send us the rules with your photos so the quote allows for them." },
      { question: "What does the Somerset West wind change?", answer: "Roof edges, pergolas, screens and freestanding walls need stronger fixings and foundations. Painting and work at height may also have to wait for a calmer day." },
    ],
  },
  {
    slug: "strand", name: "Strand", region: "Helderberg", includes: ["Gordon's Bay", "Lwandle", "Broadlands", "Greenways"],
    description: "Strand and Gordon's Bay building work: beachfront flats, balconies, rust, painting and holiday-home upkeep. What we look at before we price the job.",
    lead: "Beachfront flats, holiday homes and family houses in Strand and Gordon's Bay.",
    about: "Homes near the beach face sand, salt and direct afternoon sun. Holiday homes have another problem: a small leak can run for months before anyone sees it. If you live elsewhere, send photos and arrange access, and we can agree on how to keep you informed.",
    checks: ["Balcony edges, handrails and window frames for rust", "Leaks and damp in homes that stand empty", "Body corporate permission for work on flats", "Who will give access and approve changes on site"],
    jobs: [{ service: "painting", why: "Exteriors that need rust and salt dealt with first." }, { service: "waterproofing", why: "Balconies and flat roofs near the sea." }, { service: "tiling", why: "Bathrooms and floors in flats and holiday homes." }],
  },
];
export const getArea = (slug: string) => areas.find((a) => a.slug === slug);
