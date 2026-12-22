import { SITE_CONFIG } from './siteConfig';

export interface BlogSection {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface ExternalRef {
  label: string;
  url: string;
}

export interface BlogArticle {
  slug: string;
  category: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  excerpt: string;
  readTime: string;
  date: string;
  isoDate: string;
  img: string;
  imgAlt: string;
  sections: BlogSection[];
  recommendedModels: string[];
  relatedCategorySlugs: string[];
  externalRefs: ExternalRef[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'how-to-choose-a-welding-machine',
    category: 'Welding Guide',
    title: 'How to Choose the Right Welding Machine',
    seoTitle: 'How to Choose a Welding Machine | Ideal Welding',
    metaDescription:
      'Learn how to choose between ARC, IGBT inverter, TIG, and MIG welding machines by duty cycle, KVA, phase, and electrode size. Read the practical buying guide.',
    primaryKeyword: 'how to choose a welding machine',
    secondaryKeywords: ['ARC welding machine', 'IGBT welding machine', 'duty cycle'],
    excerpt:
      'Compare ARC, IGBT inverter, TIG, and MIG welding machines by duty cycle, input phase, KVA, and electrode diameter.',
    readTime: '5 min read',
    date: 'February 2026',
    isoDate: '2026-02-15',
    img: SITE_CONFIG.images.appFabrication,
    imgAlt: 'Metal fabricator welding a structural steel beam with golden sparks in a workshop',
    sections: [
      {
        heading: 'Start with Material Thickness and Duty Cycle',
        body: 'Duty cycle measures how many minutes out of a 10-minute period a welding machine can operate continuously at its rated amperage before thermal cut-off. Choosing the right amperage and duty cycle keeps site work moving safely without overheating.',
        bullets: [
          'Light fabrication & gates: 20–200A with a 60% duty cycle (such as ID A220FC).',
          'Heavier structural steel: 20–250A dual-phase inverter output (such as ID G250A-II).',
          'Verify electrode diameter compatibility (typically 2.5mm to 4mm for ARC jobs).',
        ],
      },
      {
        heading: 'Should You Pick a Transformer ARC or IGBT Inverter?',
        body: 'Traditional transformer welders are simple and rugged for stationary workshops. IGBT inverter welding machines deliver higher electrical efficiency, smoother arc ignition, lower spatter, and far lower weight—making them practical when moving between floors or fabrication sites.',
      },
      {
        heading: 'Check Input Supply Phase and KVA Rating',
        body: 'Before selecting a machine, confirm whether your site supplies single-phase 230V or dual/three-phase industrial power. Dual-phase IGBT units give added flexibility when running on varied workshop panels or site power supplies.',
      },
    ],
    recommendedModels: ['ID A220FC', 'ID G250A-II', 'ID CT11'],
    relatedCategorySlugs: ['arc-welding-machines', 'igbt-welding-machines', 'welding-torches-and-regulators'],
    externalRefs: [
      {
        label: 'OSHA Welding, Cutting, and Brazing Safety Overview',
        url: 'https://www.osha.gov/welding-cutting-brazing',
      },
    ],
  },
  {
    slug: 'types-of-angle-grinders-and-their-applications',
    category: 'Power Tools',
    title: 'Types of Angle Grinders and Their Applications',
    seoTitle: 'Types of Angle Grinders & Uses | Ideal Welding',
    metaDescription:
      'Compare 100mm, 125mm, 180mm, and 230mm angle grinders by wattage, RPM, and metal cutting or grinding applications. Pick the right grinder for your workshop.',
    primaryKeyword: 'types of angle grinders',
    secondaryKeywords: ['angle grinder', '100mm angle grinder', 'metal cutting grinder'],
    excerpt:
      'Understand wheel diameters from 100mm to 230mm, wattage ratings, and RPM for cutting, grinding, and weld dressing.',
    readTime: '4 min read',
    date: 'February 2026',
    isoDate: '2026-02-08',
    img: SITE_CONFIG.images.appConstruction,
    imgAlt: 'Heavy-duty electric power tool cutting and grinding concrete on a construction site',
    sections: [
      {
        heading: 'How Do Angle Grinder Wheel Sizes Differ?',
        body: 'Angle grinders are grouped primarily by maximum disc diameter. Smaller discs provide tighter control and lighter handling, while larger discs offer deeper cut depth on thick metal and masonry.',
        bullets: [
          '100mm (4-inch): Best for weld seam dressing, sheet metal cuts, and one-handed control (e.g. ID DW8-100, 850W).',
          '125mm (5-inch): Offers slightly deeper cuts while staying balanced for daily metal fabrication.',
          '180mm & 230mm (7–9-inch): Heavy-duty frames built for thick steel plates, structural cutting, and stone slabs.',
        ],
      },
      {
        heading: 'Match Wattage and RPM to the Job',
        body: 'For everyday workshop cutting and deburring, 700W–850W provides strong torque without operator strain. Always match the mounted disc RPM rating to or above the grinder no-load speed (such as 13,000 r/min on a 100mm grinder).',
      },
      {
        heading: 'Choose the Right Disc for Each Surface',
        body: 'Use thin reinforced cut-off wheels for slicing steel, depressed-centre (DC) grinding wheels for heavy weld removal, flap discs for smooth blending, and diamond blades for stone or tile.',
      },
    ],
    recommendedModels: ['ID DW8-100', 'ID CW-GREEN', 'ID BG150'],
    relatedCategorySlugs: ['angle-grinders', 'cutting-wheels-and-grinding-wheels'],
    externalRefs: [
      {
        label: 'HSE Guide to Safe Use of Abrasive Wheels',
        url: 'https://www.hse.gov.uk/pubns/books/hsg17.htm',
      },
    ],
  },
  {
    slug: 'electric-drill-vs-impact-drill',
    category: 'Drilling Guide',
    title: 'Electric Drill vs Impact Drill: What Is the Difference?',
    seoTitle: 'Electric Drill vs Impact Drill | Ideal Welding',
    metaDescription:
      'Electric drill vs impact drill explained clearly: compare drilling speed, masonry hammering, chuck capacity, and when to step up to a rotary hammer.',
    primaryKeyword: 'electric drill vs impact drill',
    secondaryKeywords: ['electric drill', 'impact drill', 'rotary hammer'],
    excerpt:
      'Know when to choose a rotary electric drill for steel and wood versus an impact drill for brick and masonry.',
    readTime: '4 min read',
    date: 'January 2026',
    isoDate: '2026-01-28',
    img: SITE_CONFIG.images.appWoodworking,
    imgAlt: 'Precision electric woodworking and drilling on a solid hardwood workbench',
    sections: [
      {
        heading: 'Electric Rotary Drill: Clean Precision on Metal & Wood',
        body: 'A standard electric drill like the ID ED02-6RF (230W, 0–3800 r/min) uses pure rotational motion. Without hammering impact, drill bits stay centred and leave clean holes in sheet steel, aluminium, and timber.',
      },
      {
        heading: 'Impact Drill: Dual-Mode Drilling for Masonry',
        body: 'An impact drill such as the ID EID13RF (750W) or ID EID03-13 (600W) lets you switch between standard rotary mode and percussion hammer mode. That added axial tapping helps masonry bits penetrate brick, plaster, and block walls.',
      },
      {
        heading: 'When Should You Upgrade to a Rotary Hammer?',
        body: 'If your team regularly drills deep anchor bolts into hard reinforced concrete (RCC), step up to an SDS hammer drill or rotary hammer like the ID GSH388 (1500W, up to 45mm) for faster progress and reduced vibration.',
      },
    ],
    recommendedModels: ['ID ED02-6RF', 'ID EID13RF', 'ID GSH388'],
    relatedCategorySlugs: ['electric-drills', 'impact-drills', 'rotary-hammers'],
    externalRefs: [],
  },
  {
    slug: 'what-is-an-igbt-welding-machine',
    category: 'Welding Guide',
    title: 'What Is an IGBT Welding Machine?',
    seoTitle: 'What Is an IGBT Welding Machine? | Ideal Welding',
    metaDescription:
      'Understand how IGBT inverter welding machines work, their advantages over transformer welders, KVA savings, and where to use models like ID G250A-II.',
    primaryKeyword: 'IGBT welding machine',
    secondaryKeywords: ['inverter welding machine', 'welding equipment', 'ID G250A-II'],
    excerpt:
      'Learn how Insulated Gate Bipolar Transistor inverter technology delivers stable arcs, higher efficiency, and portable welding power.',
    readTime: '4 min read',
    date: 'January 2026',
    isoDate: '2026-01-18',
    img: SITE_CONFIG.images.appFabrication,
    imgAlt: 'Industrial inverter welding spark on steel fabrication assembly',
    sections: [
      {
        heading: 'How Does IGBT Inverter Technology Work?',
        body: 'IGBT stands for Insulated Gate Bipolar Transistor. An IGBT welding machine converts incoming AC power into high-frequency DC output electronically, replacing heavy copper transformer windings with compact high-speed switching circuitry.',
      },
      {
        heading: 'Key Benefits for Fabrication Workshops',
        body: 'Inverter machines provide dependable arc stability while keeping weight and power draw manageable across continuous workshop tasks.',
        bullets: [
          'Compact, portable housing for moving between work bays or upper floors.',
          'Smooth current control from 20A to 250A for varied electrode sizes (2.5–3.15mm).',
          'Dual-phase flexibility (Phase I & II on models such as ID G250A-II).',
        ],
      },
      {
        heading: 'IGBT Inverter vs Conventional ARC Welder',
        body: 'Both types weld structural steel effectively. Choose IGBT when portability, quick arc restart, and steady efficiency matter most; pick a heavy-duty ARC or transformer machine when rugged simplicity on a fixed station is preferred.',
      },
    ],
    recommendedModels: ['ID G250A-II', 'ID A220FC'],
    relatedCategorySlugs: ['igbt-welding-machines', 'arc-welding-machines'],
    externalRefs: [],
  },
  {
    slug: 'how-to-choose-a-demolition-hammer',
    category: 'Construction',
    title: 'How to Choose the Right Demolition Hammer',
    seoTitle: 'How to Choose a Demolition Hammer | Ideal Welding',
    metaDescription:
      'Choose the right demolition hammer by weight, wattage, impact rate, and chisel type. Compare light 5kg breakers with rotary hammers for concrete work.',
    primaryKeyword: 'demolition hammer',
    secondaryKeywords: ['concrete breaker', 'rotary hammer', 'ID HM810S'],
    excerpt:
      'Pick the right breaker weight and impact rate to speed up concrete removal, wall chasing, and renovation tasks.',
    readTime: '4 min read',
    date: 'January 2026',
    isoDate: '2026-01-10',
    img: SITE_CONFIG.images.appConstruction,
    imgAlt: 'Worker operating a blue concrete demolition hammer on a building slab',
    sections: [
      {
        heading: 'Match Machine Weight to Work Orientation',
        body: 'A 5kg demolition hammer like the ID HM810S (1050W, 2900 r/min impact rate) balances breaking force with manageable handling—making it suitable for wall chasing, plaster removal, tile stripping, and horizontal slabs.',
      },
      {
        heading: 'Demolition Hammer vs Rotary Hammer',
        body: 'Demolition hammers deliver dedicated hammering action with zero rotation, ideal strictly for chiseling and breaking. Rotary hammers such as the ID GSH388 combine rotation and hammering so one tool can bore anchor holes and chip concrete.',
      },
      {
        heading: 'Check Chisel Geometry and Operator Safety',
        body: 'Use point chisels for cracking dense concrete and flat chisels for scaling tile or plaster. Always wear hearing protection, eye shields, dust masks, and anti-vibration gloves during breaking work.',
      },
    ],
    recommendedModels: ['ID HM810S', 'ID GSH388', 'ID HD2-20SE'],
    relatedCategorySlugs: ['demolition-hammers', 'rotary-hammers', 'hammer-drills'],
    externalRefs: [
      {
        label: 'OSHA Hand and Power Tools Safety Standards',
        url: 'https://www.osha.gov/hand-power-tools',
      },
    ],
  },
  {
    slug: 'essential-power-tools-for-construction-work',
    category: 'Construction',
    title: 'Essential Power Tools for Construction Work',
    seoTitle: 'Essential Construction Power Tools | Ideal Welding',
    metaDescription:
      'Checklist of essential power tools for construction sites in India: rotary hammers, demolition breakers, marble cutters, core drills, and concrete mixers.',
    primaryKeyword: 'power tools for construction',
    secondaryKeywords: ['industrial power tools', 'marble cutter', 'core drill'],
    excerpt:
      'Build a dependable site toolkit spanning concrete drilling, stone cutting, demolition, and aggregate mixing.',
    readTime: '5 min read',
    date: 'December 2025',
    isoDate: '2025-12-22',
    img: SITE_CONFIG.images.appConstruction,
    imgAlt: 'Construction site using heavy-duty power drills and demolition equipment',
    sections: [
      {
        heading: 'Drilling and Breaking Equipment',
        body: 'Reinforced concrete sites depend on durable drilling and breaking machines to keep structural and MEP schedules moving smoothly.',
        bullets: [
          'Rotary hammers (e.g. ID GSH388) for heavy anchor holes up to 45mm.',
          'Hammer drills (e.g. ID HD2-20SE) for overhead electrical and plumbing fasteners.',
          'Demolition hammers (e.g. ID HM810S) for breaking, chasing, and tile stripping.',
        ],
      },
      {
        heading: 'Cutting and Core Drilling Tools',
        body: 'Wet and dry marble cutters like the ID SA03-110 deliver clean cuts across stone and tiles, while diamond core drills like the ID CDC90 bore accurate round openings for conduit and duct routing.',
      },
      {
        heading: 'On-Site Mixing and Metal Prep',
        body: 'Pair job-site gear-type concrete mixers (ID CM210C, 180L drum) with 100mm angle grinders (ID DW8-100) and chop saws (ID CO2200) for rebar trimming and bracket fabrication.',
      },
    ],
    recommendedModels: ['ID SA03-110', 'ID CDC90', 'ID CM210C'],
    relatedCategorySlugs: ['marble-cutters', 'core-drills', 'concrete-mixers'],
    externalRefs: [],
  },
  {
    slug: 'how-to-select-an-air-compressor',
    category: 'Pneumatics',
    title: 'How to Select the Right Air Compressor',
    seoTitle: 'How to Select an Air Compressor | Ideal Welding',
    metaDescription:
      'Learn how to choose an air compressor by tank storage, motor HP, exhaust volume, and bar pressure for spray guns, tyre service, and pneumatic tools.',
    primaryKeyword: 'air compressor',
    secondaryKeywords: ['spray gun', 'pneumatic tools', 'ID AC10'],
    excerpt:
      'Match tank volume, motor HP, and rated bar pressure to spray painting, tyre service, and pneumatic workshop tools.',
    readTime: '4 min read',
    date: 'December 2025',
    isoDate: '2025-12-14',
    img: SITE_CONFIG.images.appAutomotive,
    imgAlt: 'Automotive workshop mechanic using pneumatic wrench connected to a blue air compressor',
    sections: [
      {
        heading: 'Tank Size Controls Continuous Airflow',
        body: 'Compact 10L direct-drive compressors such as the ID AC10 (1.5kW / 2HP, 8 bar, 0.12 m³/min) are easy to carry for tyre inflation, touch-up spraying, and cleaning dust from control panels. Larger 24L–50L receiver tanks reduce motor cycling for continuous pneumatic tool use.',
      },
      {
        heading: 'Match Bar Pressure and Air Consumption (CFM)',
        body: 'Check the working requirements of every tool you plan to connect. For example, an air impact wrench such as the ID AW110 requires 4 CFM at 90 PSI, while HVLP spray guns like the ID H827 operate at lower regulated nozzle pressures for uniform coating.',
      },
      {
        heading: 'Routine Moisture Draining Protects Your Tank',
        body: 'Open the bottom drain valve after every shift to release condensed water inside the tank. Keeping air lines dry prevents internal corrosion and protects pneumatic tool bearings.',
      },
    ],
    recommendedModels: ['ID AC10', 'ID AW110', 'ID H827'],
    relatedCategorySlugs: ['air-compressors', 'air-impact-wrenches', 'spray-guns-painting-equipment'],
    externalRefs: [],
  },
  {
    slug: 'welding-safety-tips-for-beginners',
    category: 'Safety & Maintenance',
    title: 'Welding Safety Tips for Beginners',
    seoTitle: 'Welding Safety Tips for Beginners | Ideal Welding',
    metaDescription:
      'Essential welding safety checklist covering PPE helmets, ventilation, dry workspace habits, cable checks, and fire prevention for workshop beginners.',
    primaryKeyword: 'welding safety tips',
    secondaryKeywords: ['welding equipment', 'ARC welding safety', 'welding PPE'],
    excerpt:
      'Essential protective gear, ventilation habits, and electrical inspection checks for safe ARC and IGBT welding.',
    readTime: '4 min read',
    date: 'December 2025',
    isoDate: '2025-12-03',
    img: SITE_CONFIG.images.appFabrication,
    imgAlt: 'Welder wearing helmet, leather jacket, and gloves protecting against arc sparks',
    sections: [
      {
        heading: 'Wear Full Personal Protective Equipment (PPE)',
        body: 'Never strike an arc without proper eye, face, and skin protection against ultraviolet radiation, molten spatter, and heat.',
        bullets: [
          'Auto-darkening or shaded welding helmet with clean protective cover lens.',
          'Dry leather welding gloves, apron/jacket, and closed steel-toe boots.',
          'Flame-resistant workwear with no frayed cuffs or open pockets.',
        ],
      },
      {
        heading: 'Maintain Clean Ventilation and Fire Clearance',
        body: 'Welding fumes should be drawn away from your breathing zone using open airflow or fume extraction. Clear all rags, paint tins, cardboard, and flammable solvents at least 10 metres from the welding table.',
      },
      {
        heading: 'Inspect Leads, Clamps, and Power Supply',
        body: 'Before switching on the machine, check electrode holders, earth clamps, and insulation jackets for cuts or exposed copper. Never stand on wet concrete while welding.',
      },
    ],
    recommendedModels: ['ID A220FC', 'ID G250A-II', 'ID CT11'],
    relatedCategorySlugs: ['arc-welding-machines', 'welding-torches-and-regulators'],
    externalRefs: [
      {
        label: 'AWS Safety in Welding, Cutting, and Allied Processes',
        url: 'https://www.aws.org/standards-and-publications/free-resources/safety-health/',
      },
    ],
  },
  {
    slug: 'how-to-maintain-industrial-power-tools',
    category: 'Safety & Maintenance',
    title: 'How to Maintain Industrial Power Tools',
    seoTitle: 'Power Tool Maintenance Guide | Ideal Welding',
    metaDescription:
      'Practical maintenance tips to extend the life of angle grinders, drills, hammers, and saws: vent cleaning, carbon brush checks, and proper dry storage.',
    primaryKeyword: 'maintain industrial power tools',
    secondaryKeywords: ['industrial power tools', 'power tool care', 'workshop tools'],
    excerpt:
      'Simple daily cleaning, cord inspection, brush replacement, and storage habits that keep workshop tools dependable.',
    readTime: '4 min read',
    date: 'November 2025',
    isoDate: '2025-11-20',
    img: SITE_CONFIG.images.appWoodworking,
    imgAlt: 'Clean organized carpentry workshop displaying maintained electric tools',
    sections: [
      {
        heading: 'Blow Out Cooling Vents After Dusty Shifts',
        body: 'Concrete dust, wood shavings, and iron filings insulate motors and cause overheating. Using a compact workshop air blower such as the ID BL1100 clears motor slots safely before storing tools.',
      },
      {
        heading: 'Inspect Cables, Chucks, and Carbon Brushes',
        body: 'Check power cords for kinks or cuts, keep drill chucks free of grit, and monitor carbon brushes on high-speed tools like angle grinders and planers so worn brushes are replaced before damaging the commutator.',
      },
      {
        heading: 'Use Correct Accessories and Dry Storage',
        body: 'Avoid forcing blunt bits or warped cutting wheels—extra pressure strains gears and bearings. Store tools off bare concrete floors inside dry racks or tool cases.',
      },
    ],
    recommendedModels: ['ID BL1100', 'ID DW8-100', 'ID VDC15'],
    relatedCategorySlugs: ['air-blowers', 'vacuum-cleaners', 'angle-grinders'],
    externalRefs: [],
  },
  {
    slug: 'types-of-cutting-wheels-and-grinding-wheels',
    category: 'Accessories',
    title: 'Understanding Different Types of Cutting Wheels',
    seoTitle: 'Types of Cutting & Grinding Wheels | Ideal Welding',
    metaDescription:
      'Compare cut-off wheels, depressed-centre (DC) grinding discs, GC stone wheels, flap discs, and diamond blades for steel, marble, and concrete cutting.',
    primaryKeyword: 'types of cutting wheels',
    secondaryKeywords: ['cutting wheel', 'diamond blade', 'grinding wheel'],
    excerpt:
      'Match cut-off wheels, DC/GC discs, flap discs, and diamond blades to steel, granite, marble, and finishing jobs.',
    readTime: '4 min read',
    date: 'November 2025',
    isoDate: '2025-11-08',
    img: SITE_CONFIG.images.appFabrication,
    imgAlt: 'Steel cutting and grinding workshop prep with abrasive wheels',
    sections: [
      {
        heading: 'Cut-Off Wheels vs Depressed-Centre (DC) Grinding Wheels',
        body: 'Thin reinforced cut-off wheels (4" to 14", such as Green Series 1Net discs) are built strictly for straight slicing of MS and SS steel—never grind sideways on a cut-off wheel. Depressed-centre (DC) wheels are thicker and reinforced for heavy weld bead grinding and beveling.',
      },
      {
        heading: 'When to Choose Diamond Blades',
        body: 'Abrasive discs wear rapidly on masonry. For granite, marble, ceramic tile, and concrete scoring, choose dedicated diamond blades or cup wheels sized for your marble cutter or grinder.',
      },
      {
        heading: 'Check Expiry, Flanges, and Dry Storage',
        body: 'Store reinforced wheels flat in a dry cabinet away from damp floors, and inspect every disc for hairline cracks before locking the flange nut.',
      },
    ],
    recommendedModels: ['ID CW-GREEN', 'ID DB-PRO', 'ID SA03-110'],
    relatedCategorySlugs: ['cutting-wheels-and-grinding-wheels', 'diamond-blades'],
    externalRefs: [
      {
        label: 'HSE Guide to Safe Use of Abrasive Wheels',
        url: 'https://www.hse.gov.uk/pubns/books/hsg17.htm',
      },
    ],
  },
];
