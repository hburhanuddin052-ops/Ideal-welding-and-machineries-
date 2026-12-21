import { SITE_CONFIG } from './siteConfig';

export interface BlogArticle {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  img: string;
  sections: { heading: string; body: string }[];
  recommendedModels: string[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'welding-machine',
    category: 'Welding Guide',
    title: 'Choosing the Right Welding Machine',
    excerpt:
      'Compare ARC, IGBT inverter, TIG, and MIG welding machines by duty cycle, KVA, and electrode diameter.',
    readTime: '5 min read',
    date: 'February 2026',
    img: SITE_CONFIG.images.appFabrication,
    sections: [
      {
        heading: 'Start with Material Thickness and Duty Cycle',
        body: 'Duty cycle indicates how many minutes out of ten a welding machine can operate continuously at its rated amperage without overheating. For intermittent gate repair and fabrication, a 60% duty cycle ARC welder such as the ID A220FC (20–200A) handles day-to-day site loads comfortably.',
      },
      {
        heading: 'Transformer ARC vs. IGBT Inverter',
        body: 'Modern IGBT inverter machines like the ID G250A-II offer higher electrical efficiency, stable arc ignition, and lower weight compared to conventional copper-wound transformers. If your team moves between floors or sites frequently, an inverter unit dramatically improves portability.',
      },
      {
        heading: 'Match Input Phase and KVA Capacity',
        body: 'Before ordering, verify whether your workshop runs single-phase 230V or dual/three-phase supply. Dual-phase capable units adapt better across industrial yards and temporary construction generators.',
      },
    ],
    recommendedModels: ['ID A220FC', 'ID G250A-II', 'ID CT11'],
  },
  {
    slug: 'angle-grinder',
    category: 'Power Tools',
    title: 'How to Select the Right Angle Grinder',
    excerpt:
      'Understand wheel diameters from 100mm to 230mm, wattage ratings, and RPM for cutting and grinding.',
    readTime: '4 min read',
    date: 'January 2026',
    img: SITE_CONFIG.images.appConstruction,
    sections: [
      {
        heading: 'Choose Wheel Diameter by Reach and Control',
        body: 'Compact 100mm (4-inch) grinders like the ID DW8-100 excel at one-handed weld dressing, tight corners, and light sheet metal cutting. Larger 180mm and 230mm grinders deliver deeper cut capacity for thick structural sections and masonry slabs.',
      },
      {
        heading: 'Balance Wattage with Daily Workload',
        body: 'For general fabrication and maintenance, 750W–850W delivers reliable torque without excess weight. Heavy continuous grinding on thick plates benefits from higher wattage motors and reinforced gearbox cooling.',
      },
      {
        heading: 'Always Pair the Right Disc',
        body: 'Use thin reinforced cut-off wheels for slicing, depressed-centre (DC) wheels for heavy weld grinding, and flap discs for smooth blending. Never exceed the wheel RPM rating marked on the grinder.',
      },
    ],
    recommendedModels: ['ID DW8-100', 'ID CW-100', 'ID BG150'],
  },
  {
    slug: 'drill-vs-impact',
    category: 'Drilling Guide',
    title: "Electric Drill vs Impact Drill: What's the Difference?",
    excerpt:
      'Know when to pick a rotary electric drill for steel and wood versus an impact drill for masonry.',
    readTime: '4 min read',
    date: 'January 2026',
    img: SITE_CONFIG.images.appWoodworking,
    sections: [
      {
        heading: 'Pure Rotary Precision for Metal and Timber',
        body: 'A standard electric rotary drill like the ID ED02-6RF focuses solely on smooth rotational speed (up to 3800r/min). It is ideal for crisp, accurately sized holes in sheet steel, aluminium, and carpentry panels where hammering would tear the surface.',
      },
      {
        heading: 'Adding Percussion for Brick and Light Masonry',
        body: 'Impact drills such as the ID EID13RF combine rotation with high-frequency axial vibration. Flipping to hammer mode allows carbide-tipped masonry bits to chew through brick and block walls for wall plugs and brackets.',
      },
      {
        heading: 'When to Step Up to a Rotary Hammer',
        body: 'If your crew drills dozens of deep anchor holes in reinforced concrete (RCC) every day, switch from an impact drill to an SDS rotary hammer like the ID GSH388 or ID HD2-20SE for faster progress and far less operator fatigue.',
      },
    ],
    recommendedModels: ['ID ED02-6RF', 'ID EID13RF', 'ID GSH388'],
  },
  {
    slug: 'air-compressor-sizing',
    category: 'Pneumatics',
    title: 'Sizing an Air Compressor for Your Workshop',
    excerpt:
      'Match tank volume, motor HP, and bar pressure to spray painting, tyre service, and pneumatic tools.',
    readTime: '5 min read',
    date: 'December 2025',
    img: SITE_CONFIG.images.appAutomotive,
    sections: [
      {
        heading: 'Tank Capacity Controls Tool Runtime',
        body: 'Compact 10L compressors like the ID AC10 suit portable touch-up painting, blowing dust from panels, and inflation tasks. Continuous sanding or heavy pneumatic wrenches require larger 25L–50L receiver tanks to prevent constant motor cycling.',
      },
      {
        heading: 'Working Pressure vs. Peak Pressure',
        body: 'Check the operating pressure required by your spray gun or air wrench. Most HVLP guns run cleanly at lower regulated pressures around 2–4 bar, whereas tyre inflators and impact wrenches operate nearer 6–8 bar.',
      },
    ],
    recommendedModels: ['ID AC10', 'ID H827', 'ID AW110'],
  },
  {
    slug: 'demolition-vs-rotary-hammer',
    category: 'Construction',
    title: 'Demolition Hammer vs Rotary Hammer on Site',
    excerpt:
      'Pick the right breaker weight and SDS system to speed up renovation, channeling, and concrete coring.',
    readTime: '4 min read',
    date: 'December 2025',
    img: SITE_CONFIG.images.appConstruction,
    sections: [
      {
        heading: 'Dedicated Chiseling and Breaking Power',
        body: 'Demolition hammers such as the ID HM810S focus all motor energy into hammering impact without rotation. At 5kg and 2900r/min impacting rate, it strikes the sweet spot for wall chasing, tile stripping, and horizontal slab cleanup.',
      },
      {
        heading: 'Dual-Purpose Drilling and Chipping',
        body: 'A heavy rotary hammer like the ID GSH388 lets crews bore large anchor holes up to 45mm and switch to light chiseling without hauling two machines up scaffolding.',
      },
    ],
    recommendedModels: ['ID HM810S', 'ID GSH388', 'ID HD2-20SE'],
  },
  {
    slug: 'woodworking-saw-selection',
    category: 'Woodworking',
    title: 'Circular Saw, Jigsaw, and Planer Basics',
    excerpt:
      'Build a reliable carpentry toolkit for clean rip cuts, accurate bevels, and smooth timber edges.',
    readTime: '4 min read',
    date: 'November 2025',
    img: SITE_CONFIG.images.appWoodworking,
    sections: [
      {
        heading: 'Straight Rip Cuts with a Circular Saw',
        body: 'Circular saws like the ID C7 keep long cuts square across plywood sheets and structural shuttering timber.',
      },
      {
        heading: 'Curved Profiles with a Jigsaw',
        body: 'When cutting sink openings, radii, or bevel templates, the ID GST80 jigsaw gives tight steering control with minimal splintering.',
      },
    ],
    recommendedModels: ['ID C7', 'ID GST80', 'ID EP82x1'],
  },
  {
    slug: 'abrasive-safety-guide',
    category: 'Safety & Maintenance',
    title: 'Cutting Wheel and Diamond Blade Maintenance',
    excerpt:
      'Practical storage, mounting, and RPM checks to extend blade life and protect workshop operators.',
    readTime: '3 min read',
    date: 'November 2025',
    img: SITE_CONFIG.images.appFabrication,
    sections: [
      {
        heading: 'Inspect Every Wheel Before Mounting',
        body: 'Always check abrasive discs for cracks, dampness, or warped flanges before starting work. Keep spare cut-off wheels flat in a dry cabinet away from concrete floors.',
      },
      {
        heading: 'Wet vs. Dry Diamond Cutting',
        body: 'Matching segmented, turbo, or continuous-rim diamond blades to the stone density prevents glazing and extends cutting life across marble and granite jobs.',
      },
    ],
    recommendedModels: ['ID DB-110', 'ID CW-100', 'ID SA03-110'],
  },
  {
    slug: 'lifting-equipment-checklist',
    category: 'Air & Lifting',
    title: 'Safe Lifting Practices with Chain Block Hoists',
    excerpt:
      'Key capacity, hook-latch, and load-chain checks for workshops and warehouses using 1–5 ton hoists.',
    readTime: '4 min read',
    date: 'October 2025',
    img: SITE_CONFIG.images.appAutomotive,
    sections: [
      {
        heading: 'Verify Rated Load Capacity First',
        body: 'Never exceed the stamped working load limit of a chain block hoist. Account for rigging hardware and dynamic sway when moving heavy motors or steel frames.',
      },
      {
        heading: 'Pre-Use Chain and Latch Inspection',
        body: 'Check that load chains hang twist-free, safety latches close cleanly over both hooks, and the overhead beam or anchor point is properly rated before hoisting.',
      },
    ],
    recommendedModels: ['ID CB-2T', 'ID EMD16', 'ID CO2200'],
  },
];
