// Single source of truth for all 12 City Hubs and 32 City+Service pages.
// HARD RULES (PROMPT-ANTIGRAVITY.md & agent-city-page.md):
// - Keep 1:1 URL slugs: /tree-service-in-{slug}/ and /tree-service-in-{slug}/{service}-in-{slug}/
// - Only 8 cities have service subpages: northridge, north-hills, sylmar, sherman-oaks,
//   woodland-hills, burbank, granada-hills, porter-ranch.
// - Never mix GBP NAPs across cities. Never invent street addresses for service-area GBPs.
// - Never use 8533 Columbus Ave, North Hills 91343.
// - Real verified ZIP codes, neighborhoods, corridors, tree species, and ordinances per city.

import type { ServicePillar } from './services';

export interface CityFaq {
  q: string;
  a: string;
}

export interface CityServiceLocalContext {
  localProblem: string;
  localDiagnostic: string;
  localExecutionNote: string;
}

export interface CityData {
  key: string;
  hubSlug: string; // e.g. 'tree-service-in-northridge'
  cityName: string;
  county: string;
  regionLabel: string;
  hasServiceSubpages: boolean;

  // GBP / NAP rules
  hasDedicatedGbp: boolean;
  hasVerifiedStreetAddress: boolean;
  streetAddress?: string;
  postalCode?: string;
  phone: string;
  googleCid?: string;
  hasMapUrl: string;
  mapEmbedQueryUrl: string;
  napNote?: string;

  // SEO Meta (Title <= 60 chars, Description 145-155 chars)
  metaTitle: string;
  metaDescription: string;
  h1: string;

  // Geographic & Arboricultural Entities
  zipCodes: string[];
  neighborhoods: string[];
  landmarks: string[];
  corridorsAndRoutes: string;
  wikipediaUrl: string;
  wikidataUrl: string;
  dominantTreeSpecies: string[];
  propertyTypes: string;
  directLocalSummary: string;
  localClimateAndTreeFactors: string;
  localProblemsAndFieldWork: string;
  ordinanceAndPermitContext: string;
  nearbyCityKeys: string[];
  faqs: CityFaq[];
  serviceLocalContext: Record<ServicePillar['key'], CityServiceLocalContext>;
}

export const CITIES_LIST: CityData[] = [
  {
    key: 'canoga-park',
    hubSlug: 'tree-service-in-canoga-park',
    cityName: 'Canoga Park',
    county: 'Los Angeles County',
    regionLabel: 'West San Fernando Valley (Main Dispatch Base)',
    hasServiceSubpages: false,
    hasDedicatedGbp: true,
    hasVerifiedStreetAddress: true,
    streetAddress: '21125 Saticoy St',
    postalCode: '91304',
    phone: '(818) 390-9264',
    googleCid: '17339836740351657199',
    hasMapUrl: 'https://www.google.com/maps?cid=17339836740351657199',
    mapEmbedQueryUrl:
      'https://maps.google.com/maps?q=21125%20Saticoy%20St%2C%20Canoga%20Park%2C%20CA%2091304&t=&z=13&ie=UTF8&iwloc=&output=embed',
    metaTitle: 'Tree Service in Canoga Park, CA | Top Tree Trimming',
    metaDescription:
      'ISA Certified tree service in Canoga Park, CA from our Saticoy St yard. Tree trimming, pruning, removal, stump grinding & 24/7 response. Call (818) 390-9264.',
    h1: 'Tree Service in Canoga Park, CA | Top Tree Trimming',
    zipCodes: ['91303', '91304', '91305', '91309'],
    neighborhoods: [
      'Saticoy & De Soto Corridor',
      'Historic Downtown Sherman Way',
      'Canoga Park North (91304)',
      'Lanark Park Residential Grid',
      'Topanga Canyon Blvd Border',
    ],
    landmarks: [
      'Lanark Recreation Center',
      'Sherman Way Antique Row',
      'LA River Headwaters Greenway',
      'Canoga Park Senior High District',
    ],
    corridorsAndRoutes:
      'Direct immediate dispatch from 21125 Saticoy St along De Soto Ave, Canoga Ave, Topanga Canyon Blvd (CA-27), Sherman Way, and Roscoe Blvd',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Canoga_Park,_Los_Angeles',
    wikidataUrl: 'https://www.wikidata.org/wiki/Q2936455',
    dominantTreeSpecies: [
      'Chinese Elm & Siberian Elm',
      'Mexican & California Fan Palms',
      'Southern Magnolia & Camphor',
      'Aleppo Pine & Ash',
      'Backyard Citrus & Avocado',
    ],
    propertyTypes:
      '1950s single-family ranch lots in 91304, multi-family courtyard apartments near Sherman Way, backyard ADU conversions, and light-industrial commercial yards along De Soto Ave and Canoga Ave.',
    directLocalSummary:
      'Operating directly from our main yard at 21125 Saticoy St, Top Tree Trimming delivers ISA-guided tree trimming, structural pruning, hazardous tree removal, palm skinning, and stump grinding across Canoga Park. Arrival windows depend on crew schedule, traffic, and storm urgency. Call (818) 390-9264 for a free on-site inspection.',
    localClimateAndTreeFactors:
      'West Valley summer highs routinely reach triple digits in Canoga Park, drying heavy clay-loam soils and stressing mature ash, elm, and pine canopies. When autumn Santa Ana winds sweep down from the Santa Susana Pass along Topanga Canyon Blvd, drought-weakened limbs and unskinned fan palm skirts become severe drop and ember hazards.',
    localProblemsAndFieldWork:
      'Across 91303 and 91304, our arborists frequently inspect overextended Chinese elm canopies rubbing single-story shingle roofs, shallow ficus and ash surface roots lifting side-yard walkways, and 50-foot Mexican fan palms dropping heavy seed pods into apartment courtyards and pools. Every diagnosis is confirmed on site prior to work.',
    ordinanceAndPermitContext:
      'Canoga Park lies within the City of Los Angeles, where the Protected Native Tree and Shrub Ordinance regulates pruning or removal of native Coast Live Oak, Valley Oak, California Sycamore, and Southern California Black Walnut, and Urban Forestry oversees city parkway street trees.',
    nearbyCityKeys: ['woodland-hills', 'northridge', 'porter-ranch', 'north-hills'],
    faqs: [
      {
        q: 'How quickly can Top Tree Trimming inspect a property in Canoga Park?',
        a: 'Because our main dispatch facility sits at 21125 Saticoy St in 91304, we schedule routine free estimates promptly across Canoga Park. Exact arrival depends on active rigging jobs, traffic, and emergency storm calls. Call (818) 390-9264 to book.',
      },
      {
        q: 'Do I need a City of Los Angeles permit to remove a tree in Canoga Park?',
        a: 'Most non-native backyard shade, fruit, and palm trees on private residential lots do not require a removal permit. Protected native oaks, sycamores, black walnuts, and city parkway strip trees require Urban Forestry approval before cutting.',
      },
      {
        q: 'Which Canoga Park ZIP codes and property types do you cover?',
        a: 'We serve single-family homes, apartment complexes, HOAs, retail plazas, and industrial facilities across 91303 and 91304 (plus PO Box zones 91305 and 91309), including 24/7 emergency fallen-limb clearance.',
      },
      {
        q: 'Can your stump grinder fit through a standard Canoga Park backyard gate?',
        a: 'Yes. Our self-propelled hydraulic stump grinder passes cleanly through standard 36-inch side gates common on mid-century Canoga Park ranch homes, grinding stumps 6 to 12 inches below lawn grade.',
      },
    ],
    serviceLocalContext: {
      'tree-trimming': {
        localProblem: 'Overgrown elms, ashes, and magnolias scraping 1950s ranch rooflines and shading rooftop solar along Saticoy St and Sherman Way.',
        localDiagnostic: 'Evaluating branch collar health, roof separation distance, and wind-sail density ahead of West Valley Santa Ana gusts.',
        localExecutionNote: 'Direct dispatch from 21125 Saticoy St with bucket lift and spikeless rope crews for clean canopy reduction.',
      },
      'tree-pruning': {
        localProblem: 'Heat-stressed interior deadwood and co-dominant bark inclusions inside mature shade and fruit trees in 91303 and 91304.',
        localDiagnostic: 'Checking scaffold unions, borer exit holes, and dormant timing before selective ANSI Z133.1 pruning.',
        localExecutionNote: 'Sanitized collar cuts that preserve protective shade in triple-digit West Valley summers.',
      },
      'tree-removal': {
        localProblem: 'Dead pines, storm-split elms, and invasive backyard trunks threatening block walls, ADU pads, and utility drops.',
        localDiagnostic: 'Assessing root-plate stability, rigging drop zones, and LA native tree protection rules during an on-site visit.',
        localExecutionNote: 'Piece-by-piece rope-lowered dismantling in fenced residential yards and commercial lots.',
      },
      'stump-grinding-and-removal': {
        localProblem: 'Sprouting elm and ficus stumps harboring termites or blocking ADU and patio upgrades across Canoga Park.',
        localDiagnostic: 'Measuring root-flare spread, 36-inch gate clearance, and 811 utility markings before grinding.',
        localExecutionNote: 'Carbide-wheel below-grade grinding and surface root chasing with full chip cleanup.',
      },
    },
  },
  {
    key: 'northridge',
    hubSlug: 'tree-service-in-northridge',
    cityName: 'Northridge',
    county: 'Los Angeles County',
    regionLabel: 'North-Central San Fernando Valley',
    hasServiceSubpages: true,
    hasDedicatedGbp: false,
    hasVerifiedStreetAddress: false,
    phone: '(818) 390-9264',
    googleCid: '17339836740351657199',
    hasMapUrl: 'https://www.google.com/maps?cid=17339836740351657199',
    mapEmbedQueryUrl:
      'https://maps.google.com/maps?q=Northridge%2C%20Los%20Angeles%2C%20CA&t=&z=13&ie=UTF8&iwloc=&output=embed',
    metaTitle: 'Tree Service in Northridge, CA | Top Tree Trimming',
    metaDescription:
      'Professional tree service in Northridge, CA (91324, 91325). Tree trimming, ISA pruning, safe removal & stump grinding by Top Tree Trimming. (818) 390-9264.',
    h1: 'Tree Service in Northridge, CA | Top Tree Trimming',
    zipCodes: ['91324', '91325', '91326', '91330'],
    neighborhoods: [
      'Sherwood Forest Estates',
      'CSUN University District',
      'Devonshire Country Estates',
      'Northridge Fashion Center Grid',
      'Porter Valley Border',
    ],
    landmarks: [
      'California State University, Northridge (CSUN)',
      'Northridge Recreation Center',
      'Dearborn Park',
      'Northridge Fashion Center',
    ],
    corridorsAndRoutes:
      '10-to-15-minute eastbound dispatch from our Saticoy St base via Roscoe Blvd, Nordhoff St, Devonshire St, Reseda Blvd, and Tampa Ave',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Northridge,_Los_Angeles',
    wikidataUrl: 'https://www.wikidata.org/wiki/Q1999114',
    dominantTreeSpecies: [
      'Canary Island Pine & Aleppo Pine',
      'American Sweetgum (Liquidambar)',
      'Deodar Cedar & Coast Live Oak',
      'Jacaranda & Crape Myrtle',
      'Washingtonia & Queen Palms',
    ],
    propertyTypes:
      'Half-acre ranch estates with mature conifers in Sherwood Forest, suburban pool homes in 91324 and 91325, multi-unit student rentals near CSUN, and retail plazas along Reseda Blvd and Nordhoff St.',
    directLocalSummary:
      'Top Tree Trimming provides Northridge homeowners and property managers with ISA-standard tree trimming, deadwood pruning, sectional tree removal, and stump grinding. Dispatched directly along Nordhoff St and Roscoe Blvd from our West Valley yard, arrival depends on schedule and storm load. Call (818) 390-9264 for a free on-site estimate.',
    localClimateAndTreeFactors:
      'Northridge sits directly in the path of north-to-south canyon gusts pouring out of Aliso Canyon and the CA-118 corridor. Tall 60-foot Canary Island pines, deodar cedars, and liquidambars planted on large 1960s Sherwood Forest and Devonshire Estates lots accumulate heavy end-weight and cones that snap limbs when winds exceed 40 mph.',
    localProblemsAndFieldWork:
      'In 91324 and 91325, our crew regularly addresses invasive liquidambar and ficus surface roots buckling front walkways, bark-beetle dieback in older pines, overextended oak and ash limbs hanging over backyard swimming pools, and tall palms requiring annual skinning near CSUN multi-family buildings.',
    ordinanceAndPermitContext:
      'As part of the City of Los Angeles, Northridge properties must comply with LA Protected Native Tree rules for Coast Live Oak, Valley Oak, California Sycamore, and Black Walnut, while street parkway trees along city curbs fall under Bureau of Street Services jurisdiction.',
    nearbyCityKeys: ['porter-ranch', 'granada-hills', 'north-hills', 'canoga-park'],
    faqs: [
      {
        q: 'How fast can your crew reach Northridge for tree work or storm damage?',
        a: 'Our trucks travel straight east along Roscoe Blvd, Nordhoff St, and Tampa Ave from our nearby Canoga Park yard. Routine free estimates are scheduled promptly, and 24/7 emergency dispatch depends on active storm demand and street access.',
      },
      {
        q: 'Are large oaks and sycamores protected on Northridge estate lots?',
        a: 'Yes. Under the City of Los Angeles Protected Native Tree Ordinance, native oaks, California sycamores, and Southern California black walnuts above threshold trunk diameters require city review for major pruning or removal.',
      },
      {
        q: 'How do you remove tall pines in Sherwood Forest backyards without damaging pools?',
        a: 'We never drop whole trunks in residential yards. Climbers and ground riggers lower each limb and trunk block on friction-controlled bull ropes, keeping heavy pine wood completely clear of pool decks, coping, and block walls.',
      },
      {
        q: 'Which Northridge ZIP codes do you service?',
        a: 'We cover all residential and commercial properties in 91324, 91325, 91326, and the CSUN area (91330), offering tree trimming, structural pruning, removals, palm skinning, and stump grinding.',
      },
    ],
    serviceLocalContext: {
      'tree-trimming': {
        localProblem: 'Heavy pine, cedar, and liquidambar limbs overhanging ranch roofs, pool enclosures, and Reseda Blvd driveways in 91324 and 91325.',
        localDiagnostic: 'Inspecting canopy wind-load leverage against north-valley gusts and checking roof/solar clearance.',
        localExecutionNote: 'Directional lateral reduction cuts that thin wind sails without lion-tailing or topping.',
      },
      'tree-pruning': {
        localProblem: 'Interior deadwood, heavy pine cone clusters, and competing leaders in mature Sherwood Forest and Devonshire Estates shade trees.',
        localDiagnostic: 'ISA evaluation of branch unions, bark beetle stress signs, and seasonal pruning windows.',
        localExecutionNote: 'Spikeless rope access and clean collar cuts to preserve long-lived estate canopy health.',
      },
      'tree-removal': {
        localProblem: 'Beetle-killed conifers, leaning storm-damaged eucalyptus, and root-heaving liquidambars near Northridge pools and foundations.',
        localDiagnostic: 'Checking trunk decay, drop-zone obstacles, side-yard gate width, and LA native tree status.',
        localExecutionNote: 'Controlled sectional rigging over swimming pools, ADUs, and masonry walls with full log haul-away.',
      },
      'stump-grinding-and-removal': {
        localProblem: 'Wide liquidambar, pine, and ash stumps with raised lawn roots causing mower damage and tripping hazards across Northridge yards.',
        localDiagnostic: 'Tracing lateral buttress roots, sprinkler manifolds, and 811 underground utility clearances.',
        localExecutionNote: 'Deep hydraulic carbide grinding 6 to 12 inches below turf grade plus surface root chasing.',
      },
    },
  },
  {
    key: 'north-hills',
    hubSlug: 'tree-service-in-north-hills',
    cityName: 'North Hills',
    county: 'Los Angeles County',
    regionLabel: 'Central San Fernando Valley',
    hasServiceSubpages: true,
    hasDedicatedGbp: false,
    hasVerifiedStreetAddress: false,
    phone: '(818) 390-9264',
    googleCid: '17339836740351657199',
    hasMapUrl: 'https://www.google.com/maps?cid=17339836740351657199',
    mapEmbedQueryUrl:
      'https://maps.google.com/maps?q=North%20Hills%2C%20Los%20Angeles%2C%20CA&t=&z=13&ie=UTF8&iwloc=&output=embed',
    metaTitle: 'Tree Service in North Hills, CA | Top Tree Trimming',
    metaDescription:
      'Trusted tree service in North Hills, CA (91343). Tree trimming, pruning, removal, palm cleaning & stump grinding. Free on-site estimates: (818) 390-9264.',
    h1: 'Tree Service in North Hills, CA | Top Tree Trimming',
    zipCodes: ['91343', '91393'],
    neighborhoods: [
      'North Hills West (West of I-405)',
      'North Hills East (Sepulveda Corridor)',
      'Hayvenhurst & Parthenia Estates',
      'VA Sepulveda Campus Perimeter',
      'Balboa & Nordhoff Residential Grid',
    ],
    landmarks: [
      'VA Sepulveda Ambulatory Care Campus',
      'Sepulveda Recreation Center',
      'Penny Lane / Lassen St Corridor',
      'I-405 Nordhoff & Roscoe Interchanges',
    ],
    corridorsAndRoutes:
      'Fast eastbound dispatch via Roscoe Blvd, Parthenia St, Nordhoff St, Balboa Blvd, Haskell Ave, and the I-405 San Diego Freeway',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/North_Hills,_Los_Angeles',
    wikidataUrl: 'https://www.wikidata.org/wiki/Q7055644',
    dominantTreeSpecies: [
      'Ficus Nitida & Moreton Bay Fig',
      'Mexican Fan Palm & Queen Palm',
      'Carrotwood & Tipu Tree',
      'Silver Maple & Ash',
      'Mature Backyard Citrus & Mulberry',
    ],
    propertyTypes:
      'Spacious suburban estate lots west of I-405 along Hayvenhurst and Haskell Aves, dense multi-family apartment courtyards and townhomes east of I-405 along Sepulveda Blvd, and retail strip plazas.',
    directLocalSummary:
      'Top Tree Trimming serves North Hills (91343) with licensed residential and commercial tree trimming, structural pruning, tight-lot tree removal, and below-grade stump grinding. Crews travel east down Roscoe Blvd and Parthenia St from our Canoga Park yard, with arrival based on traffic and urgency. Call (818) 390-9264.',
    localClimateAndTreeFactors:
      'Flat valley-floor heat in 91343 accelerates vigorous canopy shoots on fast-growing tipu, ficus, mulberry, and Mexican fan palms. East of I-405, tight courtyard spacings force canopies directly over carport roofs and utility service lines, while large west-side ranch lots carry aging 50-year-old shade trees needing weight reduction.',
    localProblemsAndFieldWork:
      'In North Hills, property owners and HOA managers regularly call us for carport and apartment roofline clearance along Sepulveda and Orion Aves, removal of brittle mulberry and elm deadwood west of Balboa Blvd, palm thatch removal to deter rodents, and grinding old stumps prior to backyard ADU slab pours.',
    ordinanceAndPermitContext:
      'North Hills falls under City of Los Angeles jurisdiction. Protected native oaks, sycamores, and black walnuts require municipal permits before major cutting or removal, while street-side parkway trees require LA Urban Forestry clearance.',
    nearbyCityKeys: ['northridge', 'granada-hills', 'sherman-oaks', 'sylmar'],
    faqs: [
      {
        q: 'Do you handle both west-side ranch homes and east-side apartments in North Hills?',
        a: 'Yes. We service wide residential lots west of I-405 as well as multi-family apartment complexes, HOA townhomes, and commercial plazas along Sepulveda Blvd, Nordhoff St, and Roscoe Blvd throughout 91343.',
      },
      {
        q: 'How is response time scheduled for North Hills tree service calls?',
        a: 'Crews dispatch along Roscoe Blvd, Parthenia St, and Nordhoff St from our Canoga Park base. Free estimate visits are booked in clear appointment windows, and 24/7 emergency response depends on active storm conditions.',
      },
      {
        q: 'Are tree removal permits required in North Hills 91343?',
        a: 'Common non-native yard trees like palms, ficus, citrus, tipu, and pine on private lots generally do not need a City of LA removal permit. Protected native oaks, sycamores, black walnuts, and city parkway trees do require city approval.',
      },
      {
        q: 'Can you clear overgrown branches away from apartment carports and utility drops?',
        a: 'Yes. Our climbers and bucket operators perform directional reduction cuts to pull heavy limbs back from flat apartment roofs, carports, security lighting, and residential service drops safely under ANSI Z133.1 standards.',
      },
    ],
    serviceLocalContext: {
      'tree-trimming': {
        localProblem: 'Fast-growing ficus, tipu, and mulberry canopies encroaching on apartment carports east of I-405 and ranch roofs west of Haskell Ave.',
        localDiagnostic: 'Checking branch end-weight, carport roof clearance, and service-drop separation.',
        localExecutionNote: 'Clean directional clearance cuts and multi-tree HOA/commercial maintenance scheduling.',
      },
      'tree-pruning': {
        localProblem: 'Congested interior watersprouts from previously topped mulberry and ash trees plus dead limbs over North Hills patios.',
        localDiagnostic: 'Evaluating structural limb attachment strength and decay pockets before corrective pruning.',
        localExecutionNote: 'Crown restoration and deadwood removal following ISA arboricultural standards.',
      },
      'tree-removal': {
        localProblem: 'Root-invasive ficus lifting driveways, storm-cracked shade trees, and backyard trunks blocking ADU construction in 91343.',
        localDiagnostic: 'On-site inspection of rigging anchors, fence/carport proximity, and protected native species rules.',
        localExecutionNote: 'Controlled rope-lowered dismantling in narrow apartment alleys and residential backyards.',
      },
      'stump-grinding-and-removal': {
        localProblem: 'Resprouting mulberry, ficus, and palm stumps in North Hills yards and ADU building footprints.',
        localDiagnostic: 'Verifying gate width, shallow irrigation lines, and target grinding depth.',
        localExecutionNote: 'Below-grade carbide grinding and surface root removal with complete debris cleanup.',
      },
    },
  },
  {
    key: 'sylmar',
    hubSlug: 'tree-service-in-sylmar',
    cityName: 'Sylmar',
    county: 'Los Angeles County',
    regionLabel: 'Northern San Fernando Valley Foothills',
    hasServiceSubpages: true,
    hasDedicatedGbp: true,
    hasVerifiedStreetAddress: true,
    streetAddress: '15751 Roxford St #N',
    postalCode: '91342',
    phone: '(818) 390-9391',
    hasMapUrl: 'https://www.google.com/maps/search/?api=1&query=15751+Roxford+St+%23N,+Sylmar,+CA+91342',
    mapEmbedQueryUrl:
      'https://maps.google.com/maps?q=15751%20Roxford%20St%20%23N%2C%20Sylmar%2C%20CA%2091342&t=&z=13&ie=UTF8&iwloc=&output=embed',
    metaTitle: 'Tree Service in Sylmar, CA | Top Tree Trimming',
    metaDescription:
      'Local tree service in Sylmar, CA (15751 Roxford St #N). Wind-resistant trimming, ISA pruning, tree removal & stump grinding. Call (818) 390-9391 today.',
    h1: 'Tree Service in Sylmar, CA | Top Tree Trimming',
    zipCodes: ['91342', '91392'],
    neighborhoods: [
      'Roxford St & Glenoaks Corridor',
      'Olive View Foothills',
      'Carey Ranch',
      'Sylmar Equestrian District',
      'Polk St & Foothill Blvd Grid',
    ],
    landmarks: [
      'Veterans Memorial Community Regional Park',
      'Olive View-UCLA Medical Center',
      'Los Angeles Mission College',
      'El Cariso Golf Course',
    ],
    corridorsAndRoutes:
      'Local Sylmar presence at 15751 Roxford St #N with rapid access across I-210 Foothill Fwy, I-5 Golden State Fwy, Foothill Blvd, Roxford St, Hubbard St, and Glenoaks Blvd',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Sylmar,_Los_Angeles',
    wikidataUrl: 'https://www.wikidata.org/wiki/Q2708270',
    dominantTreeSpecies: [
      'Historic Olive Trees & Eucalyptus',
      'California Pepper & Aleppo Pine',
      'Coast Live Oak & California Sycamore',
      'Mexican Fan Palm',
      'Pomegranate, Fig & Stone Fruit Trees',
    ],
    propertyTypes:
      'Deep equestrian and foothill single-family lots above Foothill Blvd, master-planned homes in Carey Ranch, townhome communities near Polk St, and industrial/warehouse yards off Roxford St and San Fernando Rd.',
    directLocalSummary:
      'With a dedicated Sylmar location at 15751 Roxford St #N (91342), Top Tree Trimming provides foothill homeowners, equestrian properties, and businesses with wind-safe tree trimming, structural pruning, hazardous tree removal, and stump grinding. Arrival depends on crew routing and canyon wind emergencies. Call (818) 390-9391.',
    localClimateAndTreeFactors:
      'Sylmar experiences some of the fiercest Santa Ana and Newhall Pass wind gusts in Southern California, funneling straight down I-5 and the San Gabriel Mountain foothills across rocky alluvial soils. Tall blue-gum eucalyptus, brittle California peppers, Aleppo pines, and unskinned fan palms face extreme wind-throw and wildfire-ember exposure.',
    localProblemsAndFieldWork:
      'Throughout 91342, our Sylmar arborists inspect wind-split eucalyptus and pepper limbs along equestrian fence lines, brush-clearance canopy overhang near Olive View and Carey Ranch roofs, heavy olive and pine overgrowth on deep ranch lots, and dead palms needing fire-safe thatch removal.',
    ordinanceAndPermitContext:
      'Sylmar lies within the City of Los Angeles Very High Fire Hazard Severity Zone along its northern foothills (requiring LAFD defensible-space roof and chimney tree clearance), while native Coast Live Oaks and California Sycamores remain protected under the LA Protected Native Tree Ordinance.',
    nearbyCityKeys: ['granada-hills', 'porter-ranch', 'north-hills', 'burbank'],
    faqs: [
      {
        q: 'Where is your Sylmar office and how do I schedule an estimate?',
        a: 'Our Sylmar location is at 15751 Roxford St #N, Sylmar, CA 91342. Call our local line at (818) 390-9391 to request a free on-site tree evaluation or 24/7 storm response anywhere in 91342.',
      },
      {
        q: 'Can tree trimming help meet Sylmar foothill brush and fire-clearance rules?',
        a: 'Yes. In foothill neighborhoods near Olive View and Carey Ranch, we raise lower tree limbs off ground brush, trim branches back from roofs and chimneys, remove deadwood, and skin dry palm skirts to reduce ember fuel.',
      },
      {
        q: 'Why do pepper and eucalyptus trees split so often in Sylmar winds?',
        a: 'Newhall Pass gusts hit dense, heavy eucalyptus and California pepper crowns with tremendous leverage. Selective interior crown thinning and end-weight reduction let high winds pass through without snapping primary limbs.',
      },
      {
        q: 'Do native oaks and sycamores in Sylmar require a permit before cutting?',
        a: 'Yes. Native Coast Live Oak, Valley Oak, California Sycamore, and Black Walnut trees are protected by the City of Los Angeles and require municipal review prior to removal or major structural pruning.',
      },
    ],
    serviceLocalContext: {
      'tree-trimming': {
        localProblem: 'Top-heavy eucalyptus, olive, pine, and pepper canopies catching fierce Newhall Pass gusts and overhanging roofs in 91342.',
        localDiagnostic: 'Evaluating wind-sail density, LAFD roof/chimney clearance needs, and branch lever arms.',
        localExecutionNote: 'Local Sylmar dispatch from Roxford St for wind-reduction thinning and defensible-space clearance.',
      },
      'tree-pruning': {
        localProblem: 'Storm-cracked interior limbs, co-dominant pine leaders, and deadwood inside mature foothill and equestrian property trees.',
        localDiagnostic: 'ISA structural check of trunk unions, decay cavities, and seasonal pruning windows.',
        localExecutionNote: 'ANSI Z133.1 deadwood excision and subordination cuts to prevent winter wind-split failures.',
      },
      'tree-removal': {
        localProblem: 'Uprooted or leaning pines, brittle dead eucalyptus, and fire-hazard palms on sloped Sylmar and equestrian lots.',
        localDiagnostic: 'Inspecting slope stability, rigging drop zones, septic/corral access, and LA native tree protection.',
        localExecutionNote: 'Sectional rigged dismantling and heavy log haul-away across deep 91342 properties.',
      },
      'stump-grinding-and-removal': {
        localProblem: 'Large eucalyptus, pepper, and pine stumps obstructing horse corrals, RV pads, and yard fencing in Sylmar.',
        localDiagnostic: 'Checking rocky alluvial soil conditions, root flare width, and 811 underground utilities.',
        localExecutionNote: 'High-torque carbide stump grinding below grade with complete chip management.',
      },
    },
  },
  {
    key: 'sherman-oaks',
    hubSlug: 'tree-service-in-sherman-oaks',
    cityName: 'Sherman Oaks',
    county: 'Los Angeles County',
    regionLabel: 'South San Fernando Valley & Santa Monica Mountains',
    hasServiceSubpages: true,
    hasDedicatedGbp: true,
    hasVerifiedStreetAddress: true,
    streetAddress: '15100 Burbank Blvd',
    postalCode: '91411',
    phone: '(818) 390-9264',
    hasMapUrl: 'https://www.google.com/maps/search/?api=1&query=15100+Burbank+Blvd,+Sherman+Oaks,+CA+91411',
    mapEmbedQueryUrl:
      'https://maps.google.com/maps?q=15100%20Burbank%20Blvd%2C%20Sherman%20Oaks%2C%20CA%2091411&t=&z=13&ie=UTF8&iwloc=&output=embed',
    metaTitle: 'Tree Service in Sherman Oaks, CA | Top Tree Trimming',
    metaDescription:
      'ISA Certified tree service in Sherman Oaks, CA (15100 Burbank Blvd). Hillside & residential trimming, pruning, removal & stump grinding. (818) 390-9264.',
    h1: 'Tree Service in Sherman Oaks, CA | Top Tree Trimming',
    zipCodes: ['91403', '91411', '91423', '91413'],
    neighborhoods: [
      'South of Ventura Blvd Hills',
      'Chandler Estates',
      'Burbank & Sepulveda Corridor (91411)',
      'Hidden Woods & Fashion Square Grid',
      'Longridge Estates',
    ],
    landmarks: [
      'Van Nuys Sherman Oaks Recreation Center',
      'Ventura Blvd Commercial Corridor',
      'Westfield Fashion Square',
      'Sherman Oaks Galleria',
    ],
    corridorsAndRoutes:
      'Local Sherman Oaks base at 15100 Burbank Blvd serving US-101 Ventura Fwy, I-405 San Diego Fwy, Burbank Blvd, Ventura Blvd, Sepulveda Blvd, Beverly Glen Blvd, and Woodman Ave',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Sherman_Oaks,_Los_Angeles',
    wikidataUrl: 'https://www.wikidata.org/wiki/Q1020944',
    dominantTreeSpecies: [
      'Protected Coast Live Oak & California Sycamore',
      'Camphor, Ficus & Tall Privacy Podocarpus',
      'Canary Island Pine & Italian Cypress',
      'Jacaranda, Magnolia & Chinese Elm',
      'Canary Island Date Palm & King Palm',
    ],
    propertyTypes:
      'Steep canyon and hillside estates south of Ventura Blvd toward Mulholland Dr, gated architectural pool residences in Longridge and Chandler Estates, mid-century homes north of Burbank Blvd, and Ventura Blvd boutiques and apartments.',
    directLocalSummary:
      'From our Sherman Oaks address at 15100 Burbank Blvd (91411), Top Tree Trimming delivers precision tree trimming, ISA structural pruning, tight-hillside tree removal, and compact-access stump grinding across 91403, 91411, and 91423. Arrival windows depend on canyon street staging and schedule. Call (818) 390-9264.',
    localClimateAndTreeFactors:
      'Sherman Oaks combines two distinct arboricultural zones: flat alluvial lots north of Ventura Blvd lined with giant 70-year-old camphor, elm, and ficus shade trees, and steep Santa Monica Mountain canyon slopes south of Ventura Blvd where protected Coast Live Oaks, towering pines, and Italian cypress grow over narrow driveways and glass-walled decks.',
    localProblemsAndFieldWork:
      'On hillside streets off Beverly Glen and Woodman Canyon, our climbers handle rope-rigged pruning and hazardous pine removals where bucket trucks cannot park on steep grades, while north of Ventura Blvd in 91411 and 91423 we perform precision canopy shaping, tall privacy hedge reduction, and root-damaged stump grinding.',
    ordinanceAndPermitContext:
      'South-of-the-Boulevard properties in Sherman Oaks hold high concentrations of native Coast Live Oak, California Sycamore, and Black Walnut strictly regulated under the City of Los Angeles Protected Native Tree Ordinance, plus brush-clearance requirements in canyon fire zones.',
    nearbyCityKeys: ['burbank', 'woodland-hills', 'north-hills', 'northridge'],
    faqs: [
      {
        q: 'Can you service steep hillside lots south of Ventura Blvd in Sherman Oaks?',
        a: 'Yes. Many canyon streets in 91403 and 91423 have narrow lanes and steep decks where aerial trucks cannot reach. Our spikeless rope climbers and rigging specialists work safely over hillside roofs, pools, and retaining walls.',
      },
      {
        q: 'Where is your Sherman Oaks location?',
        a: 'Our Sherman Oaks location is at 15100 Burbank Blvd, Sherman Oaks, CA 91411. Call (818) 390-9264 to schedule a free on-site tree inspection across 91403, 91411, and 91423.',
      },
      {
        q: 'Are Coast Live Oaks protected in the Sherman Oaks hills?',
        a: 'Yes. Native Coast Live Oaks, Valley Oaks, California Sycamores, and Southern California Black Walnuts are protected under City of Los Angeles municipal code. We follow ISA health-pruning practices and advise when city permits are required.',
      },
      {
        q: 'Do you trim tall ficus and podocarpus privacy hedges on Sherman Oaks estates?',
        a: 'Yes. In addition to large canopy trees and palms, our crews shape and top-level tall perimeter privacy hedges along property lines without scorching interior foliage.',
      },
    ],
    serviceLocalContext: {
      'tree-trimming': {
        localProblem: 'Dense camphor, elm, ficus, and hillside pine canopies overhanging architectural roofs, glass pool decks, and narrow canyon lanes.',
        localDiagnostic: 'Checking roofline clearance, canyon fire-zone spacing, and solar/view light filtering.',
        localExecutionNote: 'Local dispatch from 15100 Burbank Blvd with careful estate turf and hardscape protection.',
      },
      'tree-pruning': {
        localProblem: 'Dead interior limbs and heavy lateral branches on mature Sherman Oaks oaks, sycamores, jacarandas, and magnolias.',
        localDiagnostic: 'ISA structural evaluation respecting native oak dormancy and vascular health.',
        localExecutionNote: 'Spikeless climbing and sanitized branch-collar cuts on specimen estate trees.',
      },
      'tree-removal': {
        localProblem: 'Dying canyon pines, disease-stressed cypresses, and root-buckling ficus in zero-clearance Sherman Oaks yards.',
        localDiagnostic: 'Evaluating hillside rigging anchors, narrow street staging, and LA Protected Native Tree rules.',
        localExecutionNote: 'Precision piece-by-piece rope lowering over cantilevered decks, pools, and guest houses.',
      },
      'stump-grinding-and-removal': {
        localProblem: 'Old stumps and raised surface roots in gated courtyard gardens, pool lawns, and narrow side yards across 91403, 91411, and 91423.',
        localDiagnostic: 'Measuring gate clearance, landscape lighting conduits, and pool plumbing paths.',
        localExecutionNote: 'Compact self-propelled grinder access with full blast-screen shielding for glass doors.',
      },
    },
  },
  {
    key: 'woodland-hills',
    hubSlug: 'tree-service-in-woodland-hills',
    cityName: 'Woodland Hills',
    county: 'Los Angeles County',
    regionLabel: 'West San Fernando Valley & Santa Monica Foothills',
    hasServiceSubpages: true,
    hasDedicatedGbp: false,
    hasVerifiedStreetAddress: false,
    phone: '(818) 390-9264',
    googleCid: '17339836740351657199',
    hasMapUrl: 'https://www.google.com/maps?cid=17339836740351657199',
    mapEmbedQueryUrl:
      'https://maps.google.com/maps?q=Woodland%20Hills%2C%20Los%20Angeles%2C%20CA&t=&z=13&ie=UTF8&iwloc=&output=embed',
    metaTitle: 'Tree Service in Woodland Hills, CA | Top Tree Trimming',
    metaDescription:
      'ISA Certified tree service in Woodland Hills, CA (91364, 91367). Oak-aware pruning, tree trimming, safe removal & stump grinding. Call (818) 390-9264.',
    h1: 'Tree Service in Woodland Hills, CA | Top Tree Trimming',
    zipCodes: ['91364', '91367', '91365', '91371'],
    neighborhoods: [
      'Walnut Acres',
      'Woodland Hills South of Ventura (91364)',
      'Carlton Terrace',
      'Warner Center District',
      'Girard Tract & Mulholland Foothills',
    ],
    landmarks: [
      'Warner Center Park',
      'Pierce College Border',
      'Topanga Canyon Blvd Commercial Corridor',
      'Serrania Park',
    ],
    corridorsAndRoutes:
      '5-to-10-minute southbound dispatch from our Saticoy St yard via Topanga Canyon Blvd (CA-27), De Soto Ave, Winnetka Ave, Victory Blvd, Ventura Blvd, and US-101',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Woodland_Hills,_Los_Angeles',
    wikidataUrl: 'https://www.wikidata.org/wiki/Q1895668',
    dominantTreeSpecies: [
      'Southern California Black Walnut & Coast Live Oak',
      'California Sycamore & Valley Oak',
      'Eucalyptus, Aleppo Pine & Pepper Tree',
      'Chinese Elm, Ash & Liquidambar',
      'Canary Island Date Palm & Fan Palm',
    ],
    propertyTypes:
      'Half-acre ranch estates in Walnut Acres (91367), wooded hillside homes in the Girard Tract south of Ventura Blvd (91364), suburban pool homes in Carlton Terrace, and commercial/HOA properties around Warner Center.',
    directLocalSummary:
      'Located minutes north in Canoga Park, Top Tree Trimming serves Woodland Hills (91364 and 91367) with ISA-certified tree trimming, native-aware pruning, hazardous tree removal, and stump grinding. Arrival windows depend on crew schedule, canyon access, and storm priority. Call (818) 390-9264 for a free on-site inspection.',
    localClimateAndTreeFactors:
      'Woodland Hills consistently records the hottest summer temperatures in Los Angeles, often exceeding 105 degrees. Extreme heat and dry foothill soils cause summer limb drop in mature eucalyptus, oaks, and elms, while dense wooded canyons south of Ventura Blvd require fire-wise deadwood and roof clearance.',
    localProblemsAndFieldWork:
      'In Walnut Acres and Carlton Terrace, our arborists regularly evaluate massive spreading shade canopies over ranch roofs and pool decks, heat-stressed pine and ash dieback, heritage walnut and oak deadwood, and storm-damaged limbs along hillside drives in 91364.',
    ordinanceAndPermitContext:
      'Woodland Hills takes its very name from its historic canopy, including high numbers of Southern California Black Walnut, Coast Live Oak, Valley Oak, and California Sycamore protected by the City of Los Angeles Protected Native Tree Ordinance, alongside LAFD brush clearance rules south of Ventura Blvd.',
    nearbyCityKeys: ['canoga-park', 'sherman-oaks', 'northridge', 'porter-ranch'],
    faqs: [
      {
        q: 'Are Black Walnut and Oak trees protected in Woodland Hills?',
        a: 'Yes. Southern California Black Walnut, Coast Live Oak, Valley Oak, and California Sycamore are protected under the City of Los Angeles Protected Native Tree Ordinance. Major pruning or removal requires proper evaluation and city permitting when applicable.',
      },
      {
        q: 'How fast can your crew arrive in Woodland Hills 91364 or 91367?',
        a: 'Our main yard on Saticoy St sits right next door to Woodland Hills down Topanga Canyon Blvd and De Soto Ave. We schedule routine free estimates quickly and dispatch 24/7 for storm emergencies based on severity and road access.',
      },
      {
        q: 'Why do healthy-looking branches drop during Woodland Hills summer heat waves?',
        a: 'Extreme triple-digit heat alters internal limb moisture pressure on mature eucalyptus, oaks, sycamores, and elms. Proactive end-weight reduction and deadwood pruning significantly lower the risk of sudden summer limb drop over patios and driveways.',
      },
      {
        q: 'Do you service narrow hillside roads south of Ventura Blvd in 91364?',
        a: 'Yes. For winding Girard Tract and canyon streets where wide forestry trucks cannot turn into driveways, our rope-climbing and compact rigging teams dismantle or prune trees safely by hand.',
      },
    ],
    serviceLocalContext: {
      'tree-trimming': {
        localProblem: 'Spreading ranch-lot shade trees and hillside canopies encroaching on roofs, chimneys, and solar panels in Walnut Acres and 91364.',
        localDiagnostic: 'Evaluating summer heat-stress tolerance so over-thinning never sun-scalds interior bark.',
        localExecutionNote: 'Minutes away from our Saticoy St yard for clean roof clearance and fire-safe canopy raising.',
      },
      'tree-pruning': {
        localProblem: 'Heavy horizontal limbs prone to summer limb drop and deadwood inside Woodland Hills oaks, walnuts, sycamores, and pines.',
        localDiagnostic: 'ISA Certified Arborist structural check of branch unions, fungal conks, and native species protections.',
        localExecutionNote: 'Conservative collar cuts timed to protect vascular health through 105-degree Valley summers.',
      },
      'tree-removal': {
        localProblem: 'Dead beetle-damaged pines, hazardous leaning eucalyptus, and split trunks threatening hillside homes and Walnut Acres pools.',
        localDiagnostic: 'Checking slope rigging anchors, drop-zone targets, and City of LA protected native tree compliance.',
        localExecutionNote: 'Controlled rope-rigged sectional takedown on sloped 91364 lots and spacious 91367 estates.',
      },
      'stump-grinding-and-removal': {
        localProblem: 'Large hardwood and pine stumps blocking backyard pool remodels, turf upgrades, and side-yard access in Woodland Hills.',
        localDiagnostic: 'Inspecting root-flare width, gate dimensions, irrigation lines, and 811 underground utilities.',
        localExecutionNote: 'Deep hydraulic carbide grinding below grade with full blast-screen protection around patio glass.',
      },
    },
  },
  {
    key: 'burbank',
    hubSlug: 'tree-service-in-burbank',
    cityName: 'Burbank',
    county: 'Los Angeles County',
    regionLabel: 'East San Fernando Valley & Verdugo Foothills',
    hasServiceSubpages: true,
    hasDedicatedGbp: true,
    hasVerifiedStreetAddress: false,
    // GBP phone is (818) 390-9264. Web tracking (747) 285-7693 intentionally omitted until approved by Abraham.
    phone: '(818) 390-9264',
    hasMapUrl: 'https://www.google.com/maps/search/?api=1&query=Burbank,+CA',
    mapEmbedQueryUrl:
      'https://maps.google.com/maps?q=Burbank%2C%20CA&t=&z=13&ie=UTF8&iwloc=&output=embed',
    napNote: 'Mobile service-area arborist crews serving all Burbank neighborhoods by appointment.',
    metaTitle: 'Tree Service in Burbank, CA | Top Tree Trimming',
    metaDescription:
      'Licensed tree service in Burbank, CA (91501-91506). Tree trimming, ISA pruning, safe removal & stump grinding for homes and studios. Call (818) 390-9264.',
    h1: 'Tree Service in Burbank, CA | Top Tree Trimming',
    zipCodes: ['91501', '91502', '91504', '91505', '91506'],
    neighborhoods: [
      'Magnolia Park (91505)',
      'Rancho Adjacent (91506)',
      'Burbank Hills (91501 & 91504)',
      'Media District',
      'Northwest Burbank / Airport Adjacent',
    ],
    landmarks: [
      'Warner Bros. & Walt Disney Studios Corridor',
      'Johnny Carson Park',
      'Brace Canyon Park',
      'Downtown Burbank / San Fernando Blvd',
    ],
    corridorsAndRoutes:
      'East Valley dispatch via CA-134 Ventura Fwy, I-5 Golden State Fwy, Burbank Blvd, Magnolia Blvd, Victory Blvd, Hollywood Way, and Glenoaks Blvd',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Burbank,_California',
    wikidataUrl: 'https://www.wikidata.org/wiki/Q39056',
    dominantTreeSpecies: [
      'Camphor, Magnolia & Jacaranda',
      'Chinese Elm, Liquidambar & Ash',
      'Aleppo Pine & Deodar Cedar (Burbank Hills)',
      'Avocado, Citrus & Stone Fruit',
      'Mexican Fan Palm & Italian Cypress',
    ],
    propertyTypes:
      '1930s and 1940s Magnolia Park bungalows with long narrow ribbon driveways and detached rear garages, equestrian properties in the Rancho District, hillside view homes above Glenoaks Blvd, and commercial studio/office properties.',
    directLocalSummary:
      'Top Tree Trimming serves Burbank as an independent municipal service area across 91501 through 91506, providing residential and commercial tree trimming, structural pruning, tight-backyard tree removal, and stump grinding. Arrival depends on freeway traffic along CA-134 and I-5 plus active crew schedules. Call (818) 390-9264.',
    localClimateAndTreeFactors:
      'Burbank features two distinct environments: flat pre-war neighborhoods in Magnolia Park and Rancho where 80-year-old backyard shade and avocado trees overhang detached garages and rear alley power lines, and the steep Verdugo Mountain slopes of Burbank Hills where dry canyon winds demand fire-safe pine and eucalyptus maintenance.',
    localProblemsAndFieldWork:
      'In 91505 and 91506, narrow side-ribbon driveways often prevent wide trucks from reaching rear yards, so our rope climbers and compact 36-inch-gate stump grinders work cleanly without disturbing vintage driveways or equestrian fencing. Above Glenoaks Blvd in 91501 and 91504, we handle wind-damaged conifers and defensible-space canopy raising.',
    ordinanceAndPermitContext:
      'Unlike neighboring LA neighborhoods, Burbank is an independent city with its own Burbank Municipal Code: City of Burbank Forestry maintains public parkway street trees, and permits may apply for protected heritage/native species or hillside fire-zone work.',
    nearbyCityKeys: ['sherman-oaks', 'pasadena', 'sylmar', 'north-hills'],
    faqs: [
      {
        q: 'Can you remove or trim backyard trees behind narrow Magnolia Park driveways?',
        a: 'Yes. Many 91505 and 91506 homes have 8-foot side driveways leading to detached rear garages. Our climbers access canopies via spikeless rope rigging and hand-carry or dolly sections to our street chipper without cracking narrow concrete ribbons.',
      },
      {
        q: 'Does the City of Burbank have different tree rules than Los Angeles?',
        a: 'Yes. Burbank is an independent municipality. Public street trees in the curb parkway are managed exclusively by City of Burbank Parks and Recreation Forestry, while private-lot protected trees follow Burbank Municipal Code guidelines.',
      },
      {
        q: 'Which Burbank ZIP codes and districts do you serve?',
        a: 'We serve residential, equestrian, multi-family, and commercial properties across 91501, 91502, 91504, 91505, and 91506, including Burbank Hills, Magnolia Park, the Rancho District, and the Media District.',
      },
      {
        q: 'Do you clear branches near backyard overhead lines in Burbank?',
        a: 'We trim private property clearance around residential service drops where safe under ANSI Z133.1 electrical clearance distances. If limbs contact high-voltage Burbank Water and Power primary lines, utility line-clearance coordination is required first.',
      },
    ],
    serviceLocalContext: {
      'tree-trimming': {
        localProblem: 'Overgrown backyard camphor, elm, avocado, and palm canopies hanging over detached Magnolia Park garages and Rancho corrals.',
        localDiagnostic: 'Checking detached-garage roof clearance, BWP service-drop distances, and Verdugo foothill wind loads.',
        localExecutionNote: 'Careful rope access for narrow 1940s side-driveway lots and clean commercial plaza scheduling.',
      },
      'tree-pruning': {
        localProblem: 'Aging 70-to-80-year-old shade and fruit trees in 91505 and 91506 carrying heavy interior deadwood and crossing scaffold limbs.',
        localDiagnostic: 'ISA evaluation of trunk hollows, co-dominant unions, and seasonal structural pruning needs.',
        localExecutionNote: 'Precision collar cuts that extend mature tree longevity without harsh topping.',
      },
      'tree-removal': {
        localProblem: 'Dead conifers in Burbank Hills, storm-split backyard elms, and root-damaging trunks wedged between garages and alley walls.',
        localDiagnostic: 'Assessing narrow side-yard haul paths, rigging tie-in strength, and City of Burbank municipal tree rules.',
        localExecutionNote: 'Controlled rope-rigged sectional removal over detached garages, ADUs, and pools.',
      },
      'stump-grinding-and-removal': {
        localProblem: 'Old hardwood stumps in fenced Magnolia Park backyards and Burbank Hills terraces blocking ADUs or new sod.',
        localDiagnostic: 'Measuring narrow side-gate clearance, sprinkler manifolds, and 811 underground utility marks.',
        localExecutionNote: '36-inch-gate self-propelled hydraulic grinder taking stumps 6 to 12 inches below grade.',
      },
    },
  },
  {
    key: 'granada-hills',
    hubSlug: 'tree-service-in-granada-hills',
    cityName: 'Granada Hills',
    county: 'Los Angeles County',
    regionLabel: 'North San Fernando Valley',
    hasServiceSubpages: true,
    hasDedicatedGbp: false,
    hasVerifiedStreetAddress: false,
    phone: '(818) 390-9264',
    googleCid: '17339836740351657199',
    hasMapUrl: 'https://www.google.com/maps?cid=17339836740351657199',
    mapEmbedQueryUrl:
      'https://maps.google.com/maps?q=Granada%20Hills%2C%20Los%20Angeles%2C%20CA&t=&z=13&ie=UTF8&iwloc=&output=embed',
    metaTitle: 'Tree Service in Granada Hills, CA | Top Tree Trimming',
    metaDescription:
      'ISA Certified tree service in Granada Hills, CA (91344). Wind-resistant tree trimming, pruning, removal & stump grinding. Free estimates: (818) 390-9264.',
    h1: 'Tree Service in Granada Hills, CA | Top Tree Trimming',
    zipCodes: ['91344', '91394'],
    neighborhoods: [
      'Old Granada Hills / Balboa Highlands (Eichler District)',
      'Knollwood Country Club Estates',
      'North Granada Hills Foothills (North of Rinaldi)',
      'Chatsworth St Village Corridor',
      'Zelzah & Devonshire Residential Grid',
    ],
    landmarks: [
      'O’Melveny Park',
      'Knollwood Country Club',
      'Granada Hills Recreation Center',
      'Balboa Highlands Historic Eichler Tract',
    ],
    corridorsAndRoutes:
      '15-minute northeast dispatch via CA-118 Ronald Reagan Fwy, I-405, Balboa Blvd, Zelzah Ave, Reseda Blvd, Rinaldi St, and Chatsworth St',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Granada_Hills,_Los_Angeles',
    wikidataUrl: 'https://www.wikidata.org/wiki/Q3113426',
    dominantTreeSpecies: [
      'Deodar Cedar & Canary Island Pine',
      'Liquidambar, Chinese Elm & Ash',
      'Mature Citrus Grove Remnants (Orange, Lemon, Grapefruit)',
      'Coast Live Oak & California Sycamore',
      'Mexican & California Fan Palms',
    ],
    propertyTypes:
      'Mid-century modern flat-roof Eichler homes in Balboa Highlands with floor-to-ceiling atrium glass, hillside view estates around Knollwood and O’Melveny Park, classic 1960s ranch homes, and Chatsworth St retail businesses.',
    directLocalSummary:
      'Top Tree Trimming provides Granada Hills (91344) with wind-aware tree trimming, ISA structural pruning, sectional tree removal, and stump grinding. Dispatched directly up Balboa Blvd and CA-118 from our West Valley yard, arrival depends on active rigging schedules and windstorm priority. Call (818) 390-9264.',
    localClimateAndTreeFactors:
      'Granada Hills sits directly beneath Bee Canyon and O’Melveny Park, where downslope Santa Ana winds hit 50 to 70 mph every autumn and winter. Iconic towering deodar cedars, pines, and historic citrus trees across 91344 face intense wind shear—especially dangerous above flat-roof mid-century Eichler homes and exposed hillside tile roofs.',
    localProblemsAndFieldWork:
      'Across 91344, homeowners regularly request wind-sail crown thinning on tall conifers before October wind events, careful rope-lowered limb removal over glass-atrium Eichler courtyards in Balboa Highlands, fire-zone brush and canopy raising north of Rinaldi St, and grinding surface-rooting liquidambar stumps.',
    ordinanceAndPermitContext:
      'Granada Hills is governed by the City of Los Angeles Protected Native Tree Ordinance for native oaks, sycamores, and black walnuts, while iconic street-side deodar cedars along White Oak Ave and public parkways are strictly regulated by City of LA Urban Forestry.',
    nearbyCityKeys: ['porter-ranch', 'northridge', 'sylmar', 'north-hills'],
    faqs: [
      {
        q: 'How do you protect flat-roof Eichler homes in Balboa Highlands during tree work?',
        a: 'Mid-century Eichler homes have delicate foam or tar-and-gravel flat roofs and wide glass walls. We never drop limbs freely; every branch is tied into overhead rigging lines and swung away to safe ground drop zones.',
      },
      {
        q: 'Can we trim the famous Deodar Cedar street trees in Granada Hills?',
        a: 'Deodar cedars growing in the public city parkway strip (such as the White Oak Ave historic corridor) belong to the City of Los Angeles and require Urban Forestry authorization. Private-lot cedars and pines on your yard can be trimmed directly by our crew.',
      },
      {
        q: 'When is the best time to wind-thin tall pines and cedars in 91344?',
        a: 'Late summer through early autumn—before peak October-to-February Santa Ana windstorms funnel out of O’Melveny Park and Bee Canyon—is ideal for removing deadwood and reducing outer wind-sail leverage.',
      },
      {
        q: 'Do you provide 24/7 emergency fallen-tree service in Granada Hills?',
        a: 'Yes. During high-wind events along CA-118 and Rinaldi St, call (818) 390-9264 day or night to confirm emergency crew availability for split limbs or uprooted trees blocking driveways or roofs.',
      },
    ],
    serviceLocalContext: {
      'tree-trimming': {
        localProblem: 'Tall pines, private-lot deodar cedars, and elms catching intense Bee Canyon Santa Ana gusts over Granada Hills roofs.',
        localDiagnostic: 'Assessing wind-tunnel exposure north and south of CA-118 plus flat-roof/solar clearance.',
        localExecutionNote: 'Balanced interior airflow thinning and directional roof clearance across 91344.',
      },
      'tree-pruning': {
        localProblem: 'Heavy deadwood, storm-hung branches, and aging citrus or oak limbs in Old Granada Hills and Knollwood.',
        localDiagnostic: 'ISA structural inspection of conifer leader attachments, citrus health, and native oak status.',
        localExecutionNote: 'Zero-impact rigging over Balboa Highlands glass atriums and backyard pool decks.',
      },
      'tree-removal': {
        localProblem: 'Wind-uprooted pines, beetle-killed conifers, and foundation-lifting liquidambars on 91344 residential lots.',
        localDiagnostic: 'Evaluating root-plate heave, crane or rope rigging access, and LA protected tree rules.',
        localExecutionNote: 'Controlled sectional dismantling and complete brush/log haul-away.',
      },
      'stump-grinding-and-removal': {
        localProblem: 'Wide conifer and liquidambar stumps with invasive surface roots across Granada Hills front and back lawns.',
        localDiagnostic: 'Checking gate width, shallow PVC irrigation manifolds, and 811 underground utility lines.',
        localExecutionNote: 'Below-grade carbide grinding 6 to 12 inches deep plus surface root chasing.',
      },
    },
  },
  {
    key: 'porter-ranch',
    hubSlug: 'tree-service-in-porter-ranch',
    cityName: 'Porter Ranch',
    county: 'Los Angeles County',
    regionLabel: 'Northwest San Fernando Valley Foothills',
    hasServiceSubpages: true,
    hasDedicatedGbp: true,
    hasVerifiedStreetAddress: true,
    streetAddress: '20250 W Sorrento Ln #310.1',
    postalCode: '91326',
    phone: '(818) 714-7120',
    hasMapUrl: 'https://www.google.com/maps/search/?api=1&query=20250+W+Sorrento+Ln+%23310.1,+Porter+Ranch,+CA+91326',
    mapEmbedQueryUrl:
      'https://maps.google.com/maps?q=20250%20W%20Sorrento%20Ln%20%23310.1%2C%20Porter%20Ranch%2C%20CA%2091326&t=&z=13&ie=UTF8&iwloc=&output=embed',
    metaTitle: 'Tree Service in Porter Ranch, CA | Top Tree Trimming',
    metaDescription:
      'Local tree service in Porter Ranch, CA (20250 W Sorrento Ln). HOA & hillside tree trimming, ISA pruning, removal & stump grinding. Call (818) 714-7120.',
    h1: 'Tree Service in Porter Ranch, CA | Top Tree Trimming',
    zipCodes: ['91326'],
    neighborhoods: [
      'Westcliffe & Renaissance Gated Communities',
      'Porter Ranch Estates',
      'The Vineyards District & Sorrento Corridor',
      'Porter Valley Country Club Enclave',
      'Castlebay & Sesnon Foothills',
    ],
    landmarks: [
      'The Vineyards at Porter Ranch',
      'Holleigh Bernson Memorial Park',
      'Limekiln Canyon Park',
      'Aliso Canyon Park Trailheads',
    ],
    corridorsAndRoutes:
      'Dedicated Porter Ranch location at 20250 W Sorrento Ln #310.1 with direct access via CA-118 Ronald Reagan Fwy, Porter Ranch Dr, Tampa Ave, Reseda Blvd, Rinaldi St, and Sesnon Blvd',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Porter_Ranch,_Los_Angeles',
    wikidataUrl: 'https://www.wikidata.org/wiki/Q3399272',
    dominantTreeSpecies: [
      'Aleppo Pine, Canary Island Pine & Stone Pine',
      'Coast Live Oak & California Sycamore',
      'Olive, Crape Myrtle & Ornamental Pear',
      'Italian Cypress & Pepper Tree',
      'Canary Island Date Palm & King Palm',
    ],
    propertyTypes:
      'Guard-gated HOA hillside estates in Renaissance and Westcliffe, canyon-rim view lots with outdoor kitchens and infinity pools, classic two-story homes around Porter Valley Country Club, and modern commercial plazas.',
    directLocalSummary:
      'From our local Porter Ranch location at 20250 W Sorrento Ln #310.1 (91326), Top Tree Trimming serves gated HOA neighborhoods and hillside homes with wind-engineered tree trimming, ISA structural pruning, sectional tree removal, and stump grinding. Arrival depends on gate clearance and storm conditions. Call (818) 714-7120.',
    localClimateAndTreeFactors:
      'Perched high in the Santa Susana Mountain foothills, Porter Ranch is famous for extreme canyon wind events funneling down Limekiln and Aliso Canyons across engineered cut-and-fill hillside slopes. Shallowly irrigated HOA slopes combined with top-heavy pines, olives, and cypresses create severe wind-throw and wildfire-fuel challenges.',
    localProblemsAndFieldWork:
      'Across 91326, our Porter Ranch arborists routinely coordinate gated-community vendor access to thin wind-stressed pines along canyon view lots, raise canopies to meet LAFD brush-clearance standards near Sesnon Blvd, shape ornamental olive and courtyard trees without staining travertine pool decks, and remove storm-leaning trunks.',
    ordinanceAndPermitContext:
      'Porter Ranch properties sit largely within the City of Los Angeles Very High Fire Hazard Severity Zone, requiring strict defensible-space canopy clearance, alongside HOA architectural landscape rules and LA Protected Native Tree regulations for canyon oaks and sycamores.',
    nearbyCityKeys: ['granada-hills', 'northridge', 'canoga-park', 'sylmar'],
    faqs: [
      {
        q: 'How do I contact your Porter Ranch tree care team directly?',
        a: 'Our Porter Ranch address is 20250 W Sorrento Ln #310.1, Porter Ranch, CA 91326, and our direct local phone line is (818) 714-7120. Call anytime to schedule a free on-site estimate or 24/7 windstorm response.',
      },
      {
        q: 'Can your crew work inside guard-gated Porter Ranch HOA communities?',
        a: 'Yes. We are licensed, bonded, and insured, and we routinely coordinate gate entry, street parking rules, and clean work-hour schedules for homeowners and HOA managers across Renaissance, Westcliffe, and Porter Ranch Estates.',
      },
      {
        q: 'How do you prepare Porter Ranch trees for severe canyon windstorms?',
        a: 'Instead of topping—which ruins tree structure and causes weak regrowth—our ISA Certified Arborists perform selective interior crown thinning and end-weight reduction so 50+ mph canyon gusts pass cleanly through the canopy.',
      },
      {
        q: 'Do you help with LAFD fire-zone tree clearance in 91326?',
        a: 'Yes. For hillside lots bordering Limekiln Canyon, Aliso Canyon, and Sesnon Blvd open space, we remove deadwood, raise lower limbs above brush height, clear roof/chimney overhang, and skin dry palm thatch.',
      },
    ],
    serviceLocalContext: {
      'tree-trimming': {
        localProblem: 'Dense pines, olives, and courtyard trees catching extreme Santa Susana foothill gusts and blocking canyon views or roofs in 91326.',
        localDiagnostic: 'Evaluating HOA aesthetic standards, LAFD fire clearance, and wind-sail leverage on sloped lots.',
        localExecutionNote: 'Local Porter Ranch crew from W Sorrento Ln protecting travertine patios and outdoor kitchens.',
      },
      'tree-pruning': {
        localProblem: 'Wind-cracked interior limbs, co-dominant pine stems, and deadwood in Porter Valley and hillside HOA landscapes.',
        localDiagnostic: 'ISA structural inspection of root-flare anchoring on irrigated hillside slopes and native oak rules.',
        localExecutionNote: 'Precision ANSI Z133.1 collar cuts that strengthen trees against seasonal canyon gusts.',
      },
      'tree-removal': {
        localProblem: 'Storm-tilted pines, dead cypresses, and root-lifting trees on narrow canyon-rim backyards in Porter Ranch.',
        localDiagnostic: 'Checking slope stability, gated-community staging rules, and LA protected native species compliance.',
        localExecutionNote: 'Controlled rope-lowered dismantling over infinity pools, glass view walls, and retaining terraces.',
      },
      'stump-grinding-and-removal': {
        localProblem: 'Unsightly stumps and surface roots in manicured HOA front lawns and custom backyard hardscapes in 91326.',
        localDiagnostic: 'Locating drip-irrigation manifolds, landscape lighting wires, and 811 utilities prior to grinding.',
        localExecutionNote: 'Turf-safe compact hydraulic grinder with full ballistic debris screening around pool glass.',
      },
    },
  },
  {
    key: 'pasadena',
    hubSlug: 'tree-service-in-pasadena',
    cityName: 'Pasadena',
    county: 'Los Angeles County',
    regionLabel: 'West San Gabriel Valley & Arroyo Seco Foothills',
    hasServiceSubpages: false,
    hasDedicatedGbp: true,
    hasVerifiedStreetAddress: false,
    phone: '(626) 349-6637',
    hasMapUrl: 'https://www.google.com/maps/search/?api=1&query=Pasadena,+CA',
    mapEmbedQueryUrl:
      'https://maps.google.com/maps?q=Pasadena%2C%20CA&t=&z=13&ie=UTF8&iwloc=&output=embed',
    napNote: 'Mobile service-area arborist crews serving Pasadena residential and commercial properties by appointment.',
    metaTitle: 'Tree Service in Pasadena, CA | Top Tree Trimming',
    metaDescription:
      'ISA Certified tree service in Pasadena, CA. Heritage oak-aware pruning, tree trimming, safe removal & stump grinding. Free estimate: (626) 349-6637.',
    h1: 'Tree Service in Pasadena, CA | Top Tree Trimming',
    zipCodes: ['91101', '91103', '91104', '91105', '91106', '91107'],
    neighborhoods: [
      'Bungalow Heaven & Historic Highlands',
      'Linda Vista & Arroyo Seco Hills',
      'San Rafael Hills (91105)',
      'Hastings Ranch & East Pasadena (91107)',
      'Madison Heights & Oak Knoll',
    ],
    landmarks: [
      'Rose Bowl & Arroyo Seco Brookside Corridor',
      'Old Pasadena / Colorado Blvd',
      'Caltech & Polytechnic District',
      'Eaton Canyon Foothills',
    ],
    corridorsAndRoutes:
      'San Gabriel Valley mobile dispatch via I-210 Foothill Fwy, CA-134 Ventura Fwy, CA-110 Arroyo Seco Pkwy, Colorado Blvd, Orange Grove Blvd, Lake Ave, and Foothill Blvd',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Pasadena,_California',
    wikidataUrl: 'https://www.wikidata.org/wiki/Q485176',
    dominantTreeSpecies: [
      'Coast Live Oak, Engelmann Oak & California Sycamore',
      'Camphor, Deodar Cedar & Southern Magnolia',
      'Chinese Elm, Jacaranda & Crape Myrtle',
      'Canary Island Pine & Podocarpus',
      'California & Mexican Fan Palms',
    ],
    propertyTypes:
      'Early-1900s Craftsman bungalows in Bungalow Heaven, grand historic estates in Oak Knoll and San Rafael, wooded canyon homes along the Arroyo Seco and Eaton Canyon, and commercial/multi-family buildings near Lake Ave and Colorado Blvd.',
    directLocalSummary:
      'Top Tree Trimming serves Pasadena (91101 through 91107) with ISA-certified tree trimming, heritage-conscious structural pruning, careful sectional tree removal, palm skinning, and stump grinding. Dispatched via CA-134 and I-210, arrival times depend on freeway traffic and active jobs. Call our Pasadena line at (626) 349-6637.',
    localClimateAndTreeFactors:
      'Pasadena boasts one of the oldest and densest urban canopies in Southern California, anchored by century-old Coast Live and Engelmann oaks, towering camphors, and deodar cedars. Foothill windstorms sweeping down Eaton Canyon and the Arroyo Seco—remembered vividly from major San Gabriel wind events—place enormous torque on historic crowns.',
    localProblemsAndFieldWork:
      'Across Pasadena, our arborists evaluate heavy century-old oak and camphor limbs overhanging historic Craftsman rafters and slate/tile roofs, wind-damaged conifers in Hastings Ranch and Linda Vista, deadwood clearance in Arroyo canyon fire zones, and root-lifted stumps near brick walkways and historic carriage houses.',
    ordinanceAndPermitContext:
      'The City of Pasadena enforces one of California’s most comprehensive municipal ordinances—the Pasadena Trees and Shrubs Protection Ordinance (PMC Chapter 8.52)—protecting native trees, specimen trees on an official species/diameter list, landmark trees, and all city parkway trees. Always verify permit requirements before removal or heavy pruning.',
    nearbyCityKeys: ['burbank', 'baldwin-park', 'san-dimas', 'sherman-oaks'],
    faqs: [
      {
        q: 'How strict is the City of Pasadena Tree Protection Ordinance?',
        a: 'Very strict. Pasadena Municipal Code Chapter 8.52 protects native oaks (including Engelmann and Coast Live Oak), sycamores, walnuts, mature designated specimen species above set trunk diameters on private property, and all public street trees. We help identify when city permits apply before work begins.',
      },
      {
        q: 'What phone number reaches your Pasadena tree service dispatch?',
        a: 'Call our local Pasadena line at (626) 349-6637 to schedule a free on-site arborist evaluation or confirm 24/7 emergency storm availability across 91101, 91103, 91104, 91105, 91106, and 91107.',
      },
      {
        q: 'How do you protect historic Craftsman roofs and gardens in Pasadena?',
        a: 'Historic Pasadena homes often feature exposed rafter tails, vintage clay tiles, and brick hardscaping. Our climbers use spikeless rope systems and friction bollards to lower every cut branch softly by rope without impact.',
      },
      {
        q: 'Do you offer palm tree skinning and stump grinding in Pasadena?',
        a: 'Yes. Alongside structural pruning and hazardous removals, we skin tall fan and date palms, clear Eaton Canyon / Arroyo foothill deadwood, and grind backyard stumps 6 to 12 inches below soil grade.',
      },
    ],
    serviceLocalContext: {
      'tree-trimming': {
        localProblem: 'Century-old camphors, elms, and pines encroaching on historic Craftsman rooflines in Bungalow Heaven and Hastings Ranch.',
        localDiagnostic: 'Checking Pasadena specimen-tree pruning limits, roof separation, and Eaton Canyon wind exposure.',
        localExecutionNote: 'Gentle directional clearance cuts preserving historic neighborhood canopy character.',
      },
      'tree-pruning': {
        localProblem: 'Interior deadwood and storm-stressed limbs on Pasadena Coast Live Oaks, Engelmann Oaks, sycamores, and magnolias.',
        localDiagnostic: 'ISA Certified Arborist assessment aligned with ANSI standards and Pasadena municipal code limits.',
        localExecutionNote: 'Spikeless rope climbing and sterile collar cuts on high-value heritage specimens.',
      },
      'tree-removal': {
        localProblem: 'Dead, storm-uprooted, or decayed trees threatening historic structures in San Rafael, Linda Vista, and East Pasadena.',
        localDiagnostic: 'Verifying Pasadena PMC 8.52 permit eligibility, trunk decay severity, and tight-lot rigging anchors.',
        localExecutionNote: 'Zero-drop rope-lowered sectional dismantling over vintage roofs, walls, and gardens.',
      },
      'stump-grinding-and-removal': {
        localProblem: 'Large hardwood stumps and surface roots displacing brick walkways and garden beds across 91101-91107.',
        localDiagnostic: 'Checking narrow carriage-drive gate widths, clay irrigation pipes, and 811 underground lines.',
        localExecutionNote: 'Compact self-propelled hydraulic grinding below grade with spotless brick/lawn cleanup.',
      },
    },
  },
  {
    key: 'baldwin-park',
    hubSlug: 'tree-service-in-baldwin-park',
    cityName: 'Baldwin Park',
    county: 'Los Angeles County',
    regionLabel: 'Central San Gabriel Valley',
    hasServiceSubpages: false,
    hasDedicatedGbp: true,
    hasVerifiedStreetAddress: false,
    phone: '(626) 507-9658',
    hasMapUrl: 'https://www.google.com/maps/search/?api=1&query=Baldwin+Park,+CA',
    mapEmbedQueryUrl:
      'https://maps.google.com/maps?q=Baldwin%20Park%2C%20CA&t=&z=13&ie=UTF8&iwloc=&output=embed',
    napNote: 'Mobile service-area arborist crews serving Baldwin Park homes, businesses, and industrial yards by appointment.',
    metaTitle: 'Tree Service in Baldwin Park, CA | Top Tree Trimming',
    metaDescription:
      'Professional tree service in Baldwin Park, CA (91706). Tree trimming, pruning, removal, palm skinning & stump grinding. Free estimates: (626) 507-9658.',
    h1: 'Tree Service in Baldwin Park, CA | Top Tree Trimming',
    zipCodes: ['91706'],
    neighborhoods: [
      'Central Baldwin Park / Ramona Blvd Grid',
      'North Baldwin Park / Arrow Hwy Corridor',
      'Morgan Park District',
      'Puente Ave & Francisquito Ave Residential',
      'I-10 & I-605 Commercial / Industrial Zone',
    ],
    landmarks: [
      'Morgan Park',
      'Santa Fe Dam Recreation Area Border',
      'Original In-N-Out Burger Historic Museum Area',
      'Baldwin Park Metrolink Downtown Hub',
    ],
    corridorsAndRoutes:
      'San Gabriel Valley mobile dispatch via I-10 San Bernardino Fwy, I-605 San Gabriel River Fwy, I-210, Ramona Blvd, Baldwin Park Blvd, Maine Ave, and Dalewood St',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Baldwin_Park,_California',
    wikidataUrl: 'https://www.wikidata.org/wiki/Q804855',
    dominantTreeSpecies: [
      'Mexican Fan Palm & Queen Palm',
      'Ficus, Chinese Elm & Ash',
      'Avocado, Mango, Guava & Citrus Trees',
      'Jacaranda, Carrotwood & Mulberry',
      'Aleppo Pine & Eucalyptus',
    ],
    propertyTypes:
      'Single-family residential lots with deep backyard fruit trees and multi-car driveways, multi-unit duplexes and apartment courts, retail centers along Ramona Blvd and Puente Ave, and warehouse/industrial yards near I-605 and Arrow Hwy.',
    directLocalSummary:
      'Top Tree Trimming provides Baldwin Park (91706) homeowners and commercial facilities with licensed tree trimming, structural deadwood pruning, hazardous tree removal, palm skinning, and stump grinding. Crews dispatch along I-10 and I-605, with arrival based on schedule and traffic. Call our local line at (626) 507-9658.',
    localClimateAndTreeFactors:
      'Resting on coarse alluvial San Gabriel River wash soils near Santa Fe Dam, Baldwin Park gets hot San Gabriel Valley summers that fuel rapid vertical growth on Mexican fan palms, ficus, elms, and backyard fruit trees. Heavy monsoon humidity spikes and winter windstorms frequently overload unpruned canopies over residential roofs and rear carports.',
    localProblemsAndFieldWork:
      'Throughout 91706, our arborists handle overgrown shade and avocado trees rubbing single-family roofs and chain-link/block property walls, tall palms dropping heavy seed stalks onto driveways, invasive ficus roots lifting concrete slabs, and stump grinding for backyard ADU builds and parking expansions.',
    ordinanceAndPermitContext:
      'Within the City of Baldwin Park, public parkway trees between the sidewalk and street curb are regulated by City Public Works, and protected heritage or oak specimens may require municipal review prior to removal. We verify site scope during your free inspection.',
    nearbyCityKeys: ['pasadena', 'san-dimas', 'burbank', 'sherman-oaks'],
    faqs: [
      {
        q: 'How do I schedule a free tree estimate in Baldwin Park 91706?',
        a: 'Call our local San Gabriel Valley number at (626) 507-9658 or submit our online estimate form with your Baldwin Park street or cross-street. We confirm an on-site inspection window directly with you.',
      },
      {
        q: 'Can you trim large backyard avocado and citrus trees without ruining fruit production?',
        a: 'Yes. Many Baldwin Park homes have mature avocado, citrus, and stone-fruit trees. Our arborists thin congested interior deadwood and control upper canopy height selectively without stripping productive fruiting wood or causing sunburn.',
      },
      {
        q: 'Do you remove trees and grind stumps for ADU construction in Baldwin Park?',
        a: 'Yes. When clearing a backyard footprint for a detached ADU or patio slab in 91706, we dismantle the tree safely and coordinate deep stump grinding or root-ball clearance requirements based on your builder’s specifications.',
      },
      {
        q: 'Do you service commercial warehouses and retail centers near I-605 and I-10?',
        a: 'Yes. We provide scheduled commercial tree trimming, parking-lot clearance, palm skinning, and storm-hazard removal for industrial parks, retail plazas, and HOA properties across Baldwin Park.',
      },
    ],
    serviceLocalContext: {
      'tree-trimming': {
        localProblem: 'Fast-growing palms, elms, ficus, and backyard fruit trees overhanging roofs, carports, and commercial parking lots in 91706.',
        localDiagnostic: 'Checking roofline clearance, utility service-drop safety, and canopy sun exposure.',
        localExecutionNote: 'Clean directional shaping and palm skinning across residential and commercial Baldwin Park lots.',
      },
      'tree-pruning': {
        localProblem: 'Heavy deadwood, crossing limbs, and previously topped shade trees in central and north Baldwin Park yards.',
        localDiagnostic: 'ISA structural evaluation of branch unions, decay pockets, and fruit-tree canopy balance.',
        localExecutionNote: 'Sanitized ANSI Z133.1 collar cuts that restore wind resistance and tree health.',
      },
      'tree-removal': {
        localProblem: 'Storm-damaged pines, slab-lifting ficus trees, and dead trunks wedged near block walls and ADU sites in 91706.',
        localDiagnostic: 'On-site check of backyard rigging drop zones, gate access, and Baldwin Park municipal tree rules.',
        localExecutionNote: 'Controlled rope-lowered dismantling with full brush chipping and log haul-away.',
      },
      'stump-grinding-and-removal': {
        localProblem: 'Sprouting stumps and raised surface roots taking up driveway, lawn, and backyard living space in Baldwin Park.',
        localDiagnostic: 'Inspecting gravelly alluvial soil conditions, 36-inch gate width, and 811 underground utilities.',
        localExecutionNote: 'Below-grade hydraulic carbide grinding and surface root chasing.',
      },
    },
  },
  {
    key: 'san-dimas',
    hubSlug: 'tree-service-in-san-dimas',
    cityName: 'San Dimas',
    county: 'Los Angeles County',
    regionLabel: 'East San Gabriel Valley & San Gabriel Foothills',
    hasServiceSubpages: false,
    hasDedicatedGbp: true,
    hasVerifiedStreetAddress: false,
    // TODO before cutover: Confirm Voice Wizard number (909) 551-2875 with Abraham per PROMPT-ANTIGRAVITY.md.
    phone: '(909) 551-2875',
    hasMapUrl: 'https://www.google.com/maps/search/?api=1&query=San+Dimas,+CA',
    mapEmbedQueryUrl:
      'https://maps.google.com/maps?q=San%20Dimas%2C%20CA&t=&z=13&ie=UTF8&iwloc=&output=embed',
    napNote: 'Mobile service-area arborist crews serving San Dimas residential, equestrian, and commercial properties by appointment.',
    metaTitle: 'Tree Service in San Dimas, CA | Top Tree Trimming',
    metaDescription:
      'ISA Certified tree service in San Dimas, CA (91773). Tree trimming, oak-aware pruning, safe removal & stump grinding. Free estimate: (909) 551-2875.',
    h1: 'Tree Service in San Dimas, CA | Top Tree Trimming',
    zipCodes: ['91773'],
    neighborhoods: [
      'Via Verde Hills & Country Club Estates',
      'San Dimas Canyon Foothills',
      'Historic Downtown Bonita Ave District',
      'Lone Hill & Arrow Hwy Corridor',
      'Puddingstone / Frank G. Bonelli Park Perimeter',
    ],
    landmarks: [
      'Frank G. Bonelli Regional Park (Puddingstone Lake)',
      'San Dimas Canyon Regional Park',
      'Via Verde Country Club',
      'Historic Downtown Bonita Ave',
    ],
    corridorsAndRoutes:
      'East San Gabriel Valley mobile dispatch via I-210 Foothill Fwy, CA-57 Orange Fwy, I-10, Arrow Hwy, Bonita Ave, Lone Hill Ave, San Dimas Ave, and Via Verde',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/San_Dimas,_California',
    wikidataUrl: 'https://www.wikidata.org/wiki/Q988104',
    dominantTreeSpecies: [
      'Coast Live Oak, California Sycamore & Black Walnut',
      'Aleppo Pine, Canary Island Pine & Deodar Cedar',
      'Blue Gum Eucalyptus & California Pepper',
      'Liquidambar, Ash & Chinese Elm',
      'Mexican Fan Palm & Olive Trees',
    ],
    propertyTypes:
      'Hillside custom homes and HOA communities in Via Verde, equestrian and wooded canyon properties near San Dimas Canyon Rd, suburban ranch homes along Bonita Ave and Gladstone St, and business parks along Arrow Hwy.',
    directLocalSummary:
      'Top Tree Trimming serves San Dimas (91773) with ISA-certified tree trimming, structural deadwood pruning, hazardous hillside tree removal, palm skinning, and stump grinding. Dispatched along the I-210 and CA-57 corridor, arrival windows depend on schedule and traffic. Call (909) 551-2875 for a free on-site inspection.',
    localClimateAndTreeFactors:
      'Bordered by the San Gabriel Mountains to the north and Bonelli Regional Park hills to the south, San Dimas experiences hot foothill summers and brisk canyon wind gusts down San Dimas Canyon. Mature pines, eucalyptus, peppers, and native oaks on sloped Via Verde and northern foothill lots demand fire-safe deadwood removal and balanced crown weight.',
    localProblemsAndFieldWork:
      'Across 91773, our arborists evaluate tall conifers and eucalyptus overhanging Via Verde tile roofs and pool enclosures, fire-zone limb clearance along San Dimas Canyon equestrian lots, root-lifted stumps in suburban lawns off Gladstone and Bonita Aves, and annual palm skinning for HOA and commercial plazas.',
    ordinanceAndPermitContext:
      'The City of San Dimas enforces strict Tree Preservation regulations (San Dimas Municipal Code Chapter 18.162) protecting native oaks, sycamores, mature heritage trees, and designated Via Verde/foothill landscape trees, as well as LA County Fire defensible-space clearance in brush zones.',
    nearbyCityKeys: ['baldwin-park', 'pasadena', 'burbank', 'sylmar'],
    faqs: [
      {
        q: 'Are oak and mature trees protected by city ordinance in San Dimas?',
        a: 'Yes. San Dimas Municipal Code Chapter 18.162 regulates pruning and removal of native oaks and designated mature/heritage trees, and public parkway trees are managed by City Parks and Maintenance. We check local permit triggers during your on-site visit.',
      },
      {
        q: 'How do I book an arborist inspection in San Dimas 91773?',
        a: 'Call (909) 551-2875 or fill out our free estimate request form with your San Dimas neighborhood (such as Via Verde, Downtown Bonita Ave, or San Dimas Canyon) to confirm an inspection appointment.',
      },
      {
        q: 'Can you handle sloped Via Verde and San Dimas Canyon lots?',
        a: 'Yes. Our climbers use spikeless rope-and-saddle systems and friction lowering devices to prune or sectionally remove large pines, eucalyptus, and shade trees on terraced hillsides without damaging tile roofs or retaining walls.',
      },
      {
        q: 'Do you perform fire-safe tree trimming near San Dimas foothill brush zones?',
        a: 'Yes. For properties bordering San Dimas Canyon and Bonelli Park open space, we raise low-hanging limbs above ground vegetation, clear branches back from roofs and chimneys, remove deadwood, and skin dry palm skirts.',
      },
    ],
    serviceLocalContext: {
      'tree-trimming': {
        localProblem: 'Dense pine, eucalyptus, and shade tree canopies overhanging Via Verde hillside roofs and San Dimas Canyon equestrian fences.',
        localDiagnostic: 'Checking fire-zone roof/chimney separation, HOA guidelines, and canyon wind leverage.',
        localExecutionNote: 'Balanced directional thinning and palm skinning across 91773 properties.',
      },
      'tree-pruning': {
        localProblem: 'Interior deadwood, storm-stressed limbs, and competing leaders in San Dimas oaks, sycamores, pines, and pepper trees.',
        localDiagnostic: 'ISA Certified Arborist structural review respecting San Dimas Tree Preservation rules.',
        localExecutionNote: 'Spikeless climbing and clean ANSI Z133.1 collar cuts for long-term canopy health.',
      },
      'tree-removal': {
        localProblem: 'Beetle-killed conifers, wind-split eucalyptus, and hazardous dead trunks on sloped Via Verde and suburban 91773 lots.',
        localDiagnostic: 'Evaluating hillside rigging anchors, municipal permit triggers, and haul-out access.',
        localExecutionNote: 'Controlled sectional rope lowering over tile roofs, pools, and horse corrals.',
      },
      'stump-grinding-and-removal': {
        localProblem: 'Wide hardwood and pine stumps with raised roots across San Dimas lawns, corrals, and patio areas.',
        localDiagnostic: 'Checking slope grade, gate clearance, sprinkler lines, and 811 underground utilities.',
        localExecutionNote: 'Commercial hydraulic carbide grinding 6 to 12 inches below grade with full chip cleanup.',
      },
    },
  },
];

export const CITIES_BY_KEY: Record<string, CityData> = Object.fromEntries(
  CITIES_LIST.map((c) => [c.key, c])
);

export const CITIES_WITH_SERVICE_SUBPAGES: CityData[] = CITIES_LIST.filter(
  (c) => c.hasServiceSubpages
);

export function getCityByKey(key: string): CityData | undefined {
  return CITIES_BY_KEY[key];
}

// Builds unique, compliant SEO meta for each of the 32 City+Service pages:
// Title <= 60 chars, Meta Description 145-155 chars, unique per city+service pair.
export function getCityServiceSeo(city: CityData, service: ServicePillar) {
  const shortServiceTitle: Record<ServicePillar['key'], string> = {
    'tree-trimming': 'Tree Trimming',
    'tree-pruning': 'Tree Pruning',
    'tree-removal': 'Tree Removal',
    'stump-grinding-and-removal': 'Stump Grinding',
  };

  const label = shortServiceTitle[service.key];
  let title = `${label} in ${city.cityName}, CA | Top Tree Trimming`;
  if (title.length > 60) {
    title = `${label} in ${city.cityName} | Top Tree Trimming`;
  }

  const zipSample = city.zipCodes.slice(0, 2).join(' & ');
  const descByService: Record<ServicePillar['key'], string> = {
    'tree-trimming': `ISA Certified tree trimming in ${city.cityName}, CA (${zipSample}). Roof clearance, wind thinning & shaping by Top Tree Trimming. Call ${city.phone}.`,
    'tree-pruning': `Structural tree pruning in ${city.cityName}, CA (${zipSample}). Deadwood removal & ANSI Z133.1 tree care by Top Tree Trimming. Call ${city.phone}.`,
    'tree-removal': `Safe sectional tree removal in ${city.cityName}, CA (${zipSample}). Tight-yard rigging & 24/7 storm response by Top Tree Trimming. Call ${city.phone}.`,
    'stump-grinding-and-removal': `Below-grade stump grinding & removal in ${city.cityName}, CA (${zipSample}). Narrow-gate access & root chasing. Free quote: ${city.phone}.`,
  };

  return {
    title,
    description: descByService[service.key],
    h1: `${service.name} in ${city.cityName}, CA | Top Tree Trimming`,
  };
}
