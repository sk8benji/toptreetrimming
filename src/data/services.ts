// 4 Core Commercial Tree Care Pillars + 2 Specialty Offerings for Top Tree Trimming.
// Aligned with agent-service-page.md: real arboricultural terminology, ANSI Z133.1 / ISA practices,
// real equipment & decision criteria, zero fixed prices, zero invented claims, no semicolons or em-dashes.

export interface EquipmentRow {
  category: string;
  item: string;
  application: string;
  standard: string;
}

export interface DecisionRow {
  factor: string;
  maintainOption: string;
  removeOption: string;
}

export interface ServicePillar {
  key: 'tree-trimming' | 'tree-pruning' | 'tree-removal' | 'stump-grinding-and-removal';
  urlPrefix: string; // e.g. 'tree-trimming' -> /tree-service-in-{city}/tree-trimming-in-{city}/
  name: string;
  shortName: string;
  badge: string;
  image: string;
  imageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  shortDescription: string;
  cardBullets: string[];
  serviceTypeSchema: string;
  sameAsUrls: string[];
  symptomsIntro: string;
  symptoms: {
    symptom: string;
    cause: string;
    risk: string;
    nextStep: string;
  }[];
  procedure: {
    inspection: string;
    safety: string;
    execution: string;
    verification: string;
  };
  equipmentTable: EquipmentRow[];
  decisionHeading: string;
  decisionColHeaders: [string, string, string];
  decisionRows: DecisionRow[];
  costFactors: string[];
  maintenanceTips: string[];
}

export const CORE_SERVICES: ServicePillar[] = [
  {
    key: 'tree-trimming',
    urlPrefix: 'tree-trimming',
    name: 'Tree Trimming',
    shortName: 'Tree Trimming',
    badge: 'Canopy & Clearance',
    image: '/images/service-tree-trimming.webp',
    imageAlt: 'ISA certified arborist performing residential canopy tree trimming and roof clearance',
    secondaryImage: '/images/crew-arborist-inspection.webp',
    secondaryImageAlt: 'Certified arborist evaluating tree canopy clearance and branch weight distribution',
    shortDescription:
      'Canopy shaping, roofline and driveway clearance, wind-sail reduction, and hedge or ornamental crown maintenance for residential and commercial properties.',
    cardBullets: [
      'Roof, solar panel & utility drop clearance',
      'Wind-resistance crown thinning for valley gusts',
      'Clean branch-collar cuts without topping',
    ],
    serviceTypeSchema: 'Tree Trimming and Canopy Shaping',
    sameAsUrls: [
      'https://en.wikipedia.org/wiki/Pruning',
      'https://www.wikidata.org/wiki/Q500094',
    ],
    symptomsIntro:
      'Overgrown canopies create mechanical stress on primary limbs and rub against roofs, stucco walls, and service drops during dry Santa Ana wind events.',
    symptoms: [
      {
        symptom: 'Branches scraping roof shingles, fascia boards, or solar arrays',
        cause: 'Unchecked lateral shoot elongation over multiple growing seasons',
        risk: 'Abrasion strips roofing granules, invites rodent roof access, and shades solar panels',
        nextStep: 'Schedule directional clearance trimming to establish safe structural separation.',
      },
      {
        symptom: 'Dense, top-heavy outer foliage acting like a wind sail',
        cause: 'Rapid spring flush after winter rain without interior air-flow thinning',
        risk: 'High gust resistance increases limb snap or whole-tree uprooting during windstorms',
        nextStep: 'Request selective crown thinning to let wind pass cleanly through the canopy.',
      },
      {
        symptom: 'Low-hanging limbs blocking sidewalks, driveways, or street visibility',
        cause: 'Downward limb deflection under foliage and seed-pod weight',
        risk: 'Delivery truck strikes, pedestrian hazards, and municipal right-of-way notices',
        nextStep: 'Book crown raising to restore vertical pedestrian and vehicle clearance.',
      },
      {
        symptom: 'Uneven, lopsided canopy leaning toward structures or neighbors',
        cause: 'Phototropic growth toward sunlight or uneven past cuts',
        risk: 'Asymmetric load stresses the root plate and main trunk union',
        nextStep: 'Have an ISA Certified Arborist balance end-weight through reduction cuts.',
      },
    ],
    procedure: {
      inspection:
        'Our arborist walks the property drip line to assess species growth habit, branch union angles, roof and service-line proximity, and previous pruning wounds before planning cut percentages.',
      safety:
        'Crews establish ground drop zones with cones, verify overhead electrical line distances under OSHA and ANSI Z133.1 rules, inspect climbing saddles and ropes, and shield nearby patio fixtures or landscaping.',
      execution:
        'Climbers or bucket operators perform three-point lateral reduction and thinning cuts just outside the branch bark ridge and collar, removing no more than the foliage percentage safe for that tree species and season.',
      verification:
        'We inspect canopy symmetry and roof clearance from multiple angles, chip and haul all brush debris, blow walkways clean, and review seasonal watering or follow-up intervals with the property owner.',
    },
    equipmentTable: [
      {
        category: 'Access & Positioning',
        item: 'Forestry aerial bucket truck & double-rope climbing rigging',
        application: 'Reaching outer canopy tips without spiking live bark',
        standard: 'ANSI Z133.1 climbing & aerial lift protocols',
      },
      {
        category: 'Precision Cutting',
        item: 'Japanese-tooth hand saws, pole pruners & top-handle arborist saws',
        application: 'Smooth branch-collar cuts that promote rapid callus closure',
        standard: 'Sanitized blades between diseased specimens',
      },
      {
        category: 'Rigging & Lowering',
        item: 'Friction bollards, cambium savers & braided bull ropes',
        application: 'Controlled lowering of limbs over roofs, pools, and fences',
        standard: 'Rated working load limits per limb weight',
      },
      {
        category: 'Site Cleanup',
        item: 'High-capacity brush chipper & commercial blowers',
        application: 'Complete wood waste processing and spotless yard cleanup',
        standard: 'OSHA hearing, eye, and feed-chute protection',
      },
    ],
    decisionHeading: 'Routine Tree Trimming vs. Structural Pruning or Removal',
    decisionColHeaders: ['Tree Condition', 'When Trimming Is Appropriate', 'When Pruning or Removal Is Needed'],
    decisionRows: [
      {
        factor: 'Canopy Density',
        maintainOption: 'Healthy live foliage encroaching on roofs, walkways, or views',
        removeOption: 'Interior deadwood, fungal decay, or split co-dominant trunks',
      },
      {
        factor: 'Trunk & Root Stability',
        maintainOption: 'Sound root flare with stable soil and balanced vertical trunk',
        removeOption: 'Heaving soil plate, basal cavities, or severe structural lean',
      },
      {
        factor: 'Species Growth Response',
        maintainOption: 'Vigorous shade, citrus, ficus, or ornamental trees needing clearance',
        removeOption: 'Dead trees, invasive root damage, or irreversible pest decline',
      },
      {
        factor: 'Previous Cut History',
        maintainOption: 'Well-maintained trees on a 1-to-3-year trim cycle',
        removeOption: 'Previously topped trees with weakly attached watersprouts needing corrective restoration',
      },
    ],
    costFactors: [
      'Mature tree height, canopy spread, and total volume of green waste hauled away',
      'Species wood density, thorns, or heavy frond/seed-pod litter (such as palms, oaks, or eucalyptus)',
      'Backyard vs. curbside truck access for our aerial lift and brush chipper',
      'Proximity to roofs, pool enclosures, skylights, fences, or utility service drops requiring rope rigging',
      'Number of trees grouped into a single scheduled crew visit',
    ],
    maintenanceTips: [
      'Never allow anyone to top a tree or use climbing spikes on a living shade tree you plan to keep.',
      'Inspect roof and service-drop clearance each autumn before peak Santa Ana windstorms arrive.',
      'Water deep along the outer drip line rather than against the trunk collar to prevent crown rot.',
      'Call an arborist promptly if you spot sudden leaf scorch, oozing bark, or fresh sawdust bore holes.',
    ],
  },
  {
    key: 'tree-pruning',
    urlPrefix: 'tree-pruning',
    name: 'Tree Pruning',
    shortName: 'Tree Pruning',
    badge: 'ISA Health & Structure',
    image: '/images/service-tree-pruning.webp',
    imageAlt: 'Arborist making a precise structural tree pruning cut outside the branch collar',
    secondaryImage: '/images/service-tree-trimming.webp',
    secondaryImageAlt: 'Healthy structurally pruned shade tree canopy allowing dappled sunlight and airflow',
    shortDescription:
      'Health-focused deadwood removal, structural training for young and mature trees, diseased limb excision, and crown restoration performed by ISA Certified Arborists.',
    cardBullets: [
      'Dead, dying, diseased & crossing limb removal',
      'Co-dominant stem subordination & structural balance',
      'Species-timed dormant & seasonal pruning schedules',
    ],
    serviceTypeSchema: 'Arboricultural Tree Pruning',
    sameAsUrls: [
      'https://en.wikipedia.org/wiki/Arboriculture',
      'https://www.wikidata.org/wiki/Q274681',
    ],
    symptomsIntro:
      'Structural defects, dead interior limbs, and bark inclusions weaken trees from the inside out long before outer leaves show distress.',
    symptoms: [
      {
        symptom: 'Brittle deadwood limbs hanging inside or over the canopy',
        cause: 'Shading out, drought dieback, or localized vascular infection',
        risk: 'Dead branches drop without warning onto driveways, patios, or roofs',
        nextStep: 'Book crown cleaning to excise dead, dying, and broken wood cleanly.',
      },
      {
        symptom: 'V-shaped co-dominant stems with tight included bark',
        cause: 'Two competing leaders growing at similar diameters without a strong branch union',
        risk: 'High split hazard down the main trunk during wind or heavy rain loads',
        nextStep: 'Request structural subordination pruning to favor one dominant central leader.',
      },
      {
        symptom: 'Crossing or rubbing branches wearing through protective bark',
        cause: 'Congested interior scaffold limbs competing for space',
        risk: 'Open cambium wounds invite wood-decay fungi and boring insects',
        nextStep: 'Have an arborist selectively remove the weaker interfering limb.',
      },
      {
        symptom: 'Dense clusters of vertical watersprouts after old improper cuts',
        cause: 'Stress sprouting triggered by past heading or topping cuts',
        risk: 'Shallowly anchored shoots grow heavy rapidly and snap easily in gusts',
        nextStep: 'Schedule multi-cycle crown restoration pruning to rebuild stable scaffold branches.',
      },
    ],
    procedure: {
      inspection:
        'An ISA Certified Arborist examines trunk flare health, scaffold limb attachments, included bark unions, fungal fruiting bodies, pest activity, and seasonal dormancy timing.',
      safety:
        'All climbers and ground technicians follow ANSI Z133.1 safety requirements, wearing rated helmets, eye protection, and chainsaw protection while isolating drop zones below the tree.',
      execution:
        'Using sanitized hand saws and precision pruning tools, we execute clean three-cut removals outside the branch collar, preserving cambium tissue and avoiding flush cuts or stubbed limbs.',
      verification:
        'Every cut plane and rigging anchor point is checked before descent, diseased wood is isolated for proper disposal, and the property is raked, chipped, and blown spotless.',
    },
    equipmentTable: [
      {
        category: 'Arborist Diagnostics',
        item: 'Sounding mallet, binoculars & root-collar probe',
        application: 'Checking hollow decay pockets, upper unions, and girdling roots',
        standard: 'ISA visual tree assessment guidelines',
      },
      {
        category: 'Sterile Hand Pruning',
        item: 'Tri-edge arborist pull saws & bypass loppers',
        application: 'Clean vascular cuts on live and diseased limbs under 4 inches',
        standard: 'Disinfected between trees to prevent pathogen spread',
      },
      {
        category: 'Canopy Access',
        item: 'Spikeless rope-and-saddle climbing systems with friction savers',
        application: 'Zero puncture damage to living bark or cambium layers',
        standard: 'ANSI Z133.1 spikeless live-tree standard',
      },
      {
        category: 'Debris Processing',
        item: 'Enclosed forestry chipper truck & tarped cleanup',
        application: 'Safe containment and haul-away of diseased or dead wood',
        standard: 'Clean-site verification before crew departure',
      },
    ],
    decisionHeading: 'Tree Pruning vs. Cosmetic Trimming: Knowing the Difference',
    decisionColHeaders: ['Aspect', 'Structural Tree Pruning', 'Routine Canopy Trimming'],
    decisionRows: [
      {
        factor: 'Primary Objective',
        maintainOption: 'Long-term biological health, structural strength, and defect correction',
        removeOption: 'Exterior shape, property line clearance, and size management',
      },
      {
        factor: 'Target Branches',
        maintainOption: 'Deadwood, diseased limbs, crossing branches, and competing leaders',
        removeOption: 'Overextended outer shoots encroaching on roofs, walks, or views',
      },
      {
        factor: 'Seasonal Timing',
        maintainOption: 'Timed to species dormancy, bloom cycle, and pest inactivity windows',
        removeOption: 'Performed as needed for clearance and seasonal storm preparation',
      },
      {
        factor: 'Cut Placement',
        maintainOption: 'Selective collar and subordination cuts inside the scaffold structure',
        removeOption: 'Outer crown reduction and directional clearance cuts',
      },
    ],
    costFactors: [
      'Tree species, maturity, and whether protected native oak or sycamore rules apply',
      'Amount of interior deadwood or hazardous hanging limbs requiring rope rigging',
      'Need for multi-stem structural restoration after previous improper topping',
      'Sanitation protocols required when excising contagious fungal or borer-damaged wood',
      'Accessibility for climbing gear or aerial lift staging on sloped or gated lots',
    ],
    maintenanceTips: [
      'Begin structural training on young trees within 2 to 3 years of planting to prevent costly future splits.',
      'Schedule deciduous structural pruning during late-winter dormancy when branch architecture is clearly visible.',
      'Avoid heavy pruning on drought-stressed oaks during peak summer heat waves.',
      'Never apply household paint or tar over fresh pruning cuts because sealants trap moisture and rot.',
    ],
  },
  {
    key: 'tree-removal',
    urlPrefix: 'tree-removal',
    name: 'Tree Removal',
    shortName: 'Tree Removal',
    badge: 'Hazardous & Tight-Quarter',
    image: '/images/service-tree-removal.webp',
    imageAlt: 'Controlled sectional tree removal with rigging ropes in a Southern California yard',
    secondaryImage: '/images/crew-arborist-inspection.webp',
    secondaryImageAlt: 'Certified arborist assessing hazardous tree lean and drop zone rigging clearance',
    shortDescription:
      'Safe sectional dismantling and removal of dead, storm-damaged, root-invasive, or hazardous trees in tight residential yards and commercial sites, plus 24/7 emergency dispatch.',
    cardBullets: [
      'Controlled rope-rigged dismantling in tight yards',
      '24/7 emergency storm & fallen tree response',
      'Complete trunk bucking, brush chipping & haul-away',
    ],
    serviceTypeSchema: 'Hazardous and Residential Tree Removal',
    sameAsUrls: [
      'https://en.wikipedia.org/wiki/Felling',
      'https://www.wikidata.org/wiki/Q1479465',
    ],
    symptomsIntro:
      'When severe decay, trunk splitting, pest mortality, or foundation uplift makes retention unsafe, controlled sectional removal protects your home and surrounding structures.',
    symptoms: [
      {
        symptom: 'Cracked or heaving soil mounding on one side of the root plate',
        cause: 'Root-plate failure after heavy winter rain followed by canyon gusts',
        risk: 'Imminent whole-tree uprooting toward roofs, vehicles, or power lines',
        nextStep: 'Request immediate 24/7 emergency arborist assessment and stabilization or removal.',
      },
      {
        symptom: 'Deep vertical trunk cracks, hollow cavities, or shelf mushrooms at the base',
        cause: 'Internal heartwood and buttress-root decay reducing load capacity',
        risk: 'Catastrophic trunk snap even in moderate wind conditions',
        nextStep: 'Have an ISA Certified Arborist evaluate residual shell thickness on site.',
      },
      {
        symptom: 'More than 50 percent canopy dieback, sloughing bark, or beetle exit holes',
        cause: 'Irreversible vascular mortality from borers, drought, or root disease',
        risk: 'Dead standing wood becomes brittle rapidly and unsafe to climb if delayed',
        nextStep: 'Remove the dead specimen while structural rigging anchor points remain predictable.',
      },
      {
        symptom: 'Aggressive surface roots buckling foundations, sewer laterals, or block walls',
        cause: 'Oversized tree species planted too close to slabs or masonry structures',
        risk: 'Ongoing structural slab displacement and recurring underground pipe damage',
        nextStep: 'Evaluate full tree removal paired with below-grade stump and root grinding.',
      },
    ],
    procedure: {
      inspection:
        'We evaluate trunk structural integrity, lean direction, overhead utility clearance, underground targets, equipment access width, and whether municipal protected-tree permits apply before quoting.',
      safety:
        'Our crew secures a strict exclusion perimeter under OSHA and ANSI Z133.1 protocols, sets lowering bollards and taglines, and coordinates utility or street staging when required.',
      execution:
        'Because urban Los Angeles lots rarely allow open felling, climbers or aerial operators dismantle the canopy and trunk piece by piece, lowering heavy wood sections smoothly on rated rigging lines.',
      verification:
        'All limbs are chipped, heavy trunk logs are loaded and hauled off site, the cut stump is left flush at ground level (or ground below grade upon request), and patios and lawns are cleaned thoroughly.',
    },
    equipmentTable: [
      {
        category: 'Heavy Rigging',
        item: 'Port-a-Wrap / bollard lowering devices, blocks & high-strength arborist bull ropes',
        application: 'Zero-impact lowering of multi-hundred-pound trunk sections over structures',
        standard: 'ANSI Z133.1 rigging safety factor compliance',
      },
      {
        category: 'Aerial & Crane Support',
        item: 'Forestry bucket lift & crane-assisted picks for compromised dead trees',
        application: 'Safe removal when internal decay makes climbing unsafe',
        standard: 'Certified operator & load-chart verification',
      },
      {
        category: 'Felling & Bucking',
        item: 'Commercial forestry chainsaws, felling wedges & cant hooks',
        application: 'Controlled hinge cuts and sectional trunk bucking',
        standard: 'Full chainsaw chaps, helmet, eye, and ear PPE',
      },
      {
        category: 'Haul-Away Fleet',
        item: 'High-volume drum chipper & heavy log-hauling dump trucks',
        application: 'Complete removal of brush, wood chips, and heavy trunk rounds',
        standard: 'DOT-secured load transport & green-waste recycling',
      },
    ],
    decisionHeading: 'When to Preserve With Pruning vs. When Full Tree Removal Is Necessary',
    decisionColHeaders: ['Diagnostic Factor', 'Candidate for Preservation', 'Candidate for Safe Removal'],
    decisionRows: [
      {
        factor: 'Live Canopy Ratio',
        maintainOption: 'Majority of upper crown holds healthy buds and vigorous foliage',
        removeOption: 'Over half of primary scaffold limbs are dead, brittle, or non-budding',
      },
      {
        factor: 'Trunk & Root Decay',
        maintainOption: 'Minor surface bark wound with solid sound wood and stable root flare',
        removeOption: 'Deep basal cavity, fungal conks, split main union, or lifting root plate',
      },
      {
        factor: 'Proximity to Structures',
        maintainOption: 'Clearance can be maintained safely through directional reduction cuts',
        removeOption: 'Trunk base is directly displacing home foundation, retaining wall, or main sewer',
      },
      {
        factor: 'Protected Species Status',
        maintainOption: 'Protected native oaks, sycamores, or walnuts eligible for health maintenance',
        removeOption: 'Permitted hazardous/dead protected trees or non-protected nuisance specimens',
      },
    ],
    costFactors: [
      'Total height, trunk diameter at breast height (DBH), and overall wood weight',
      'Structural decay level (brittle dead trees may require aerial lift or crane picks rather than rope climbing)',
      'Obstacles beneath the canopy including houses, ADUs, pools, glass enclosures, fences, and power lines',
      'Side-gate width and carry distance from backyard work area to street chipper and log truck',
      'Optional add-ons such as deep stump grinding, surface root chasing, or municipal permit documentation',
    ],
    maintenanceTips: [
      'Verify whether your tree falls under municipal protected-tree ordinances before scheduling live removal.',
      'Do not wait years to remove a completely dead tree because decaying wood loses rigging strength and becomes costlier to dismantle.',
      'After storm damage, stay clear of limbs touching cualquier overhead wire and call 911 or the utility before calling a tree crew.',
      'Pair tree removal with stump grinding if you plan to replant, install turf, or pour concrete flatwork.',
    ],
  },
  {
    key: 'stump-grinding-and-removal',
    urlPrefix: 'stump-grinding-and-removal',
    name: 'Stump Grinding and Removal',
    shortName: 'Stump Grinding',
    badge: 'Below-Grade Grinding',
    image: '/images/service-stump-grinding.webp',
    imageAlt: 'Commercial hydraulic stump grinder removing a tree stump below lawn grade',
    secondaryImage: '/images/crew-arborist-inspection.webp',
    secondaryImageAlt: 'Arborist checking underground utility clearances and surface root spread around a tree stump',
    shortDescription:
      'Below-grade mechanical stump grinding and surface buttress-root chasing to eliminate tripping hazards, pest habitats, and unsightly suckers so you can replant or landscape cleanly.',
    cardBullets: [
      'Grinding 6 to 12+ inches below surrounding grade',
      'Narrow-gate self-propelled grinders for backyards',
      'Surface root chasing & clean wood-chip backfill or haul',
    ],
    serviceTypeSchema: 'Stump Grinding and Root Removal',
    sameAsUrls: [
      'https://en.wikipedia.org/wiki/Stump_grinder',
      'https://www.wikidata.org/wiki/Q1781177',
    ],
    symptomsIntro:
      'Leftover tree stumps sprout aggressive root suckers, harbor termites and carpenter ants, block mowers, and prevent new landscaping or hardscape construction.',
    symptoms: [
      {
        symptom: 'Old cut stump sprouting constant thorny or leafy suckers across the lawn',
        cause: 'Stored carbohydrates in the living root collar pushing vigorous regrowth',
        risk: 'Suckers drain soil moisture and colonize flower beds and fence lines',
        nextStep: 'Grind the entire stump core and root flare below soil grade to halt sprouting.',
      },
      {
        symptom: 'Decaying wood stump attracting termites, beetles, or fungal mushrooms',
        cause: 'Moist decomposing cellulose sitting close to residential framing',
        risk: 'Wood-destroying insects establish colonies yards away from home sill plates',
        nextStep: 'Eliminate the decaying stump wood through mechanical below-grade grinding.',
      },
      {
        symptom: 'Raised buttress roots creating lawn tripping hazards and mower damage',
        cause: 'Shallow lateral roots left behind after past tree cutting',
        risk: 'Foot-traffic falls, broken sprinkler heads, and uneven sod installation',
        nextStep: 'Include surface root chasing during your stump grinding appointment.',
      },
      {
        symptom: 'Stump blocking a planned patio, driveway extension, fence, or new tree',
        cause: 'Dense hardwood bole occupying usable yard square footage',
        risk: 'Pouring concrete or building over unremoved wood leads to void settlement as roots rot',
        nextStep: 'Specify deep grinding depth during our on-site inspection to match your project needs.',
      },
    ],
    procedure: {
      inspection:
        'We measure stump diameter across the widest root flare, trace visible surface roots, measure gate width for grinder access, and review 811 underground utility and irrigation line locations.',
      safety:
        'Technicians set up heavy debris blast shields around windows, vehicles, and pool areas, verify underground utility clearances, and wear full ANSI Z133.1 face, eye, and hearing protection.',
      execution:
        'Our hydraulic carbide-tooth cutter wheel sweeps methodically across the bole and root flare, shredding hardwood into fine mulch 6 to 12 inches below finished soil level (or deeper for replanting).',
      verification:
        'We probe the cavity depth to verify zero solid wood remains above target grade, backfill the depression neatly with grindings (or haul excess chips away per your preference), and sweep surrounding hardscapes clean.',
    },
    equipmentTable: [
      {
        category: 'Backyard Grinding',
        item: 'Self-propelled narrow-access hydraulic stump grinder (fits standard 36-inch gates)',
        application: 'Fenced residential backyards and courtyard planters without lawn damage',
        standard: 'Operator presence safety controls & turf-safe tracks/tires',
      },
      {
        category: 'Large Bole Grinding',
        item: 'High-torque commercial carbide-wheel stump cutter',
        application: 'Wide mature oak, ficus, pine, eucalyptus, and palm root balls',
        standard: 'Deep below-grade sweep capability',
      },
      {
        category: 'Containment',
        item: 'Modular ballistic debris screens & protective plywood barriers',
        application: 'Shielding sliding glass doors, stucco, parked cars, and pools from flying chips',
        standard: '360-degree work-zone perimeter check',
      },
      {
        category: 'Utility Safety',
        item: '811 DigAlert coordination & irrigation valve inspection',
        application: 'Preventing strikes on shallow gas, telecom, electrical, or PVC lines',
        standard: 'California 811 underground excavation safety',
      },
    ],
    decisionHeading: 'Mechanical Stump Grinding vs. Full Stump Excavation',
    decisionColHeaders: ['Project Requirement', 'Mechanical Stump Grinding', 'Full Root-Ball Excavation'],
    decisionRows: [
      {
        factor: 'Lawn, Sod, or Groundcover',
        maintainOption: 'Ideal: grinds 6 to 12 inches below grade with minimal disturbance to surrounding yard',
        removeOption: 'Unnecessary trenching and heavy soil disruption',
      },
      {
        factor: 'Replanting a New Tree Nearby',
        maintainOption: 'Deep 12-to-18-inch grinding plus chip removal allows planting adjacent to the old spot',
        removeOption: 'Used only if planting a large-box tree in the exact center footprint immediately',
      },
      {
        factor: 'Tight Backyard Gate Access',
        maintainOption: 'Compact track grinders pass cleanly through 36-inch residential side gates',
        removeOption: 'Excavators often require fence removal and heavy grading repair',
      },
      {
        factor: 'Structural Footing / ADU Foundation',
        maintainOption: 'Not sufficient alone beneath load-bearing structural footings',
        removeOption: 'Required when structural engineers specify complete organic root excavation under footings',
      },
    ],
    costFactors: [
      'Diameter of the stump measured across the widest ground-level root flare (not just the cut top)',
      'Extent of exposed lateral surface roots requiring chasing across the lawn or planter',
      'Hardwood vs. fibrous palm root-ball density and target grinding depth below grade',
      'Gate width, stairs, or hillside retaining walls affecting machine access',
      'Whether wood grindings stay on site as mulch backfill or are loaded and hauled away',
    ],
    maintenanceTips: [
      'Mark private sprinkler lines, landscape lighting wires, and pool plumbing before grinding day.',
      'Remove excess wood grindings and replace with clean topsoil before laying new sod over the ground spot, since decomposing chips draw nitrogen from soil.',
      'Avoid chemical stump-rot powders, which take years to soften hardwood and pose hazards to pets and children.',
      'Bundle stump grinding with your initial tree removal visit whenever possible to save a separate mobilization.',
    ],
  },
];

export interface AdditionalService {
  name: string;
  badge: string;
  image: string;
  imageAlt: string;
  shortDescription: string;
  bulletPoints: string[];
}

export const ADDITIONAL_SERVICES: AdditionalService[] = [
  {
    name: 'Palm Tree Skinning & Cleaning',
    badge: 'SoCal Palm Care',
    image: '/images/service-palm-skinning.webp',
    imageAlt: 'Professional arborist skinning and trimming tall California fan palm trees',
    shortDescription:
      'Safe removal of dry dead thatch skirts, heavy fruit/seed pods, and rat or fire hazards on Mexican fan palms, California fan palms, Queen palms, and Canary Island date palms.',
    bulletPoints: [
      'Dead frond & fire-fuel thatch removal',
      'Seed pod removal to prevent patio staining & sprouts',
      'Smooth trunk skinning without over-pruning green fronds',
    ],
  },
  {
    name: '24/7 Emergency Tree Service',
    badge: '24/7 Storm Dispatch',
    image: '/images/hero-tree-service.webp',
    imageAlt: '24/7 emergency tree service crew with bucket truck clearing storm-damaged limbs',
    shortDescription:
      'Round-the-clock emergency dispatch across the San Fernando Valley and LA County for fallen trees, split limbs over roofs or driveways, and windstorm hazards.',
    bulletPoints: [
      '24/7 rapid dispatch for fallen or split trees',
      'Controlled rope & lift removal off roofs and fences',
      'Complete hazard stabilization & storm debris haul-away',
    ],
  },
];

export function getServiceByKey(key: string): ServicePillar | undefined {
  return CORE_SERVICES.find((s) => s.key === key);
}
