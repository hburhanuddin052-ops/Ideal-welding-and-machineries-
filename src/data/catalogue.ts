export type ProductType = 'Power Tools' | 'Welding Equipment' | 'Air & Lifting' | 'Accessories';

export interface Category {
  name: string;
  desc: string;
  type: ProductType;
  img: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  name: string;
  category: string;
  type: ProductType;
  model: string;
  part: string;
  img: string;
  featured: boolean;
  summary: string;
  applications: string[];
  specs: ProductSpec[];
}

export const CATEGORIES: Category[] = [
  { name: 'Angle Grinders', desc: '100mm to 230mm heavy-duty grinders.', type: 'Power Tools', img: '/assets/products/id_dw8_100.jpg' },
  { name: 'Marble Cutters', desc: '110mm to 180mm wet & dry cutters.', type: 'Power Tools', img: '/assets/products/id_sa03_110.jpg' },
  { name: 'Cut-Off Saws', desc: '205mm to 400mm metal chop saws.', type: 'Power Tools', img: '/assets/products/id_co2200.jpg' },
  { name: 'Demolition Hammers', desc: 'Heavy concrete breakers & chisels.', type: 'Power Tools', img: '/assets/products/id_hm810s.jpg' },
  { name: 'Core Drills', desc: '90mm to 280mm diamond core drills.', type: 'Power Tools', img: '/assets/products/id_cdc90.jpg' },
  { name: 'Concrete Mixers', desc: '180L gear & barrow type mixers.', type: 'Power Tools', img: '/assets/products/id_cm210c.jpg' },
  { name: 'Circular Saws', desc: '185mm to 355mm wood cutting saws.', type: 'Power Tools', img: '/assets/products/id_c7.jpg' },
  { name: 'Jigsaws', desc: 'Precision curve & bevel cutting.', type: 'Power Tools', img: '/assets/products/id_gst80.jpg' },
  { name: 'Electric Planers', desc: '82mm to 110mm timber planers.', type: 'Power Tools', img: '/assets/products/id_ep82x1.jpg' },
  { name: 'Sanders and Polishers', desc: 'Orbital, belt, & disc polishers.', type: 'Power Tools', img: '/assets/products/id_os100.jpg' },
  { name: 'Air Blowers', desc: 'High-velocity workshop blowers.', type: 'Air & Lifting', img: '/assets/products/id_bl1100.jpg' },
  { name: 'Vacuum Cleaners', desc: '15L to 50L stainless tank vacs.', type: 'Air & Lifting', img: '/assets/products/id_vdc15.jpg' },
  { name: 'Electric Drills', desc: '6.5mm to 16mm rotary drills.', type: 'Power Tools', img: '/assets/products/id_ed02_6rf.jpg' },
  { name: 'Cordless Drills', desc: '3.6V to 18V Li-Ion drill drivers.', type: 'Power Tools', img: '/assets/products/id_cl12v.jpg' },
  { name: 'Impact Drills', desc: 'Masonry & steel percussion drills.', type: 'Power Tools', img: '/assets/products/id_eid03_13.jpg' },
  { name: 'Hammer Drills', desc: '20mm to 38mm SDS hammer drills.', type: 'Power Tools', img: '/assets/products/id_hd2_20se.jpg' },
  { name: 'Rotary Hammers', desc: 'Heavy-duty 38mm–45mm rotary hammers.', type: 'Power Tools', img: '/assets/products/id_gsh388.jpg' },
  { name: 'Magnetic Drills', desc: '16mm to 50mm steel core drills.', type: 'Power Tools', img: '/assets/products/id_emd16.jpg' },
  { name: 'Bench Grinders', desc: '150mm to 250mm bench grinders.', type: 'Power Tools', img: '/assets/products/id_bg150.jpg' },
  { name: 'Pressure Washers', desc: '130 to 300 bar high-pressure washers.', type: 'Air & Lifting', img: '/assets/products/id_pw180.jpg' },
  { name: 'Impact Wrenches', desc: 'High-torque electric bolt wrenches.', type: 'Power Tools', img: '/assets/products/id_ew12.jpg' },
  { name: 'Drill and Screw Drivers', desc: 'Drywall & machine screwdrivers.', type: 'Power Tools', img: '/assets/products/id_sd8_10.jpg' },
  { name: 'Pneumatic Tools', desc: 'Air die grinders, sanders & wrenches.', type: 'Air & Lifting', img: '/assets/products/id_aw110.jpg' },
  { name: 'Air Compressors', desc: '10L to 50L direct & silent compressors.', type: 'Air & Lifting', img: '/assets/products/id_ac10.jpg' },
  { name: 'Spray Guns', desc: 'HVLP, electric & airless sprayers.', type: 'Air & Lifting', img: '/assets/products/id_h827.jpg' },
  { name: 'Welding Machines', desc: 'ARC, IGBT, TIG, MIG & Transformer.', type: 'Welding Equipment', img: '/assets/products/id_a220fc.jpg' },
  { name: 'Welding Torches and Regulators', desc: 'Gas torches, nozzles & regulators.', type: 'Welding Equipment', img: '/assets/products/id_ct11.jpg' },
  { name: 'Chain Blocks and Wire Rope Hoists', desc: '1–5 Ton chain blocks & electric hoists.', type: 'Air & Lifting', img: '/assets/products/id_chain_block.jpg' },
  { name: 'Diamond Blades', desc: 'Granite, marble & TCT blades.', type: 'Accessories', img: '/assets/products/id_diamond_blade.jpg' },
  { name: 'Cutting Wheels and Grinding Wheels', desc: 'Cut-off, DC, GC & flap discs.', type: 'Accessories', img: '/assets/products/id_cutting_wheel.jpg' },
];

export const PRODUCTS: Product[] = [
  // Featured 8 models with exact specs & cropped imagery from Ideal PDF catalogues
  {
    name: 'Angle Grinder',
    category: 'Angle Grinders',
    type: 'Power Tools',
    model: 'ID DW8-100',
    part: '26809',
    img: '/assets/products/id_dw8_100.jpg',
    featured: true,
    summary:
      'Compact 100mm heavy-duty angle grinder engineered for continuous metal cutting, weld dressing, and workshop fabrication.',
    applications: ['Weld seam grinding', 'Sheet metal cutting', 'Deburring & surface prep'],
    specs: [
      { label: 'Rated Power Input', value: '850W' },
      { label: 'No Load Speed', value: '13000r/min' },
      { label: 'Max. Wheel Dia.', value: '100mm' },
      { label: 'Catalogue Ref.', value: 'Page 05' },
    ],
  },
  {
    name: 'ARC Welding Machine',
    category: 'Welding Machines',
    type: 'Welding Equipment',
    model: 'ID A220FC',
    part: '23899',
    img: '/assets/products/id_a220fc.jpg',
    featured: true,
    summary:
      'Reliable ARC welding machine with strong arc stability for structural steel fabrication, repair work, and on-site contracting.',
    applications: ['Structural steel fabrication', 'Gate & grille welding', 'Site maintenance'],
    specs: [
      { label: 'KVA', value: '8' },
      { label: 'O/P Amp', value: '20-200' },
      { label: 'Duty Cycle', value: '60%' },
      { label: 'O/P Volt', value: '28' },
      { label: 'I/P Frequency', value: '50/60Hz' },
      { label: 'Phase', value: 'I' },
      { label: 'Electrode Diameter', value: '3.15-4mm' },
    ],
  },
  {
    name: 'IGBT Welding Machine',
    category: 'Welding Machines',
    type: 'Welding Equipment',
    model: 'ID G250A-II',
    part: '27229',
    img: '/assets/products/id_g250a_ii.jpg',
    featured: true,
    summary:
      'High-efficiency dual-phase IGBT inverter welder delivering smooth current control, reduced spatter, and dependable heavy-duty output.',
    applications: ['Heavy fabrication yards', 'Pipeline & tank repair', 'Industrial workshops'],
    specs: [
      { label: 'KVA', value: '6.8' },
      { label: 'O/P Amp', value: '20-250' },
      { label: 'Phase', value: 'I & II' },
      { label: 'O/P Volt', value: '29' },
      { label: 'Duty Cycle', value: '60%' },
      { label: 'I/P Frequency', value: '50/60Hz' },
      { label: 'Electrode Diameter', value: '2.5-3.15mm' },
    ],
  },
  {
    name: 'Electric Drill',
    category: 'Electric Drills',
    type: 'Power Tools',
    model: 'ID ED02-6RF',
    part: '26351',
    img: '/assets/products/id_ed02_6rf.jpg',
    featured: true,
    summary:
      'Lightweight high-speed rotary drill built for precision drilling and fastening in thin steel, aluminium, and timber assemblies.',
    applications: ['Sheet metal fabrication', 'Cabinetry & carpentry', 'Electrical panel fitting'],
    specs: [
      { label: 'Rated Power Input', value: '230W' },
      { label: 'No Load Speed', value: '0-3800r/min' },
      { label: 'Max. Steel / Wood', value: '6.5mm / 9mm' },
      { label: 'Catalogue Ref.', value: 'Page 01' },
    ],
  },
  {
    name: 'Impact Drill',
    category: 'Impact Drills',
    type: 'Power Tools',
    model: 'ID EID13RF',
    part: '27827',
    img: '/assets/products/id_eid13rf.jpg',
    featured: true,
    summary:
      'Dual-mode 13mm impact drill combining high-torque rotary drilling with hammer percussion for brick, masonry, wood, and steel.',
    applications: ['Masonry anchor fixing', 'General construction', 'Metal & wood drilling'],
    specs: [
      { label: 'Rated Power Input', value: '750W' },
      { label: 'No Load Speed', value: '0-1800r/min' },
      { label: 'Max. Steel / Wood', value: '13mm / 20mm' },
      { label: 'Catalogue Ref.', value: 'Page 02' },
    ],
  },
  {
    name: 'Rotary Hammer',
    category: 'Rotary Hammers',
    type: 'Power Tools',
    model: 'ID GSH388',
    part: '26694',
    img: '/assets/products/id_gsh388.jpg',
    featured: true,
    summary:
      'Heavy-duty 1500W rotary hammer designed for rapid anchor boring, reinforced concrete drilling, and light demolition chiseling.',
    applications: ['RCC structural drilling', 'Anchor bolt installation', 'Chipping & channeling'],
    specs: [
      { label: 'Rated Power Input', value: '1500W' },
      { label: 'No Load Speed', value: '305r/min' },
      { label: 'Max. Drilling Dia.', value: '45mm' },
      { label: 'Catalogue Ref.', value: 'Page 04' },
    ],
  },
  {
    name: 'Demolition Hammer',
    category: 'Demolition Hammers',
    type: 'Power Tools',
    model: 'ID HM810S',
    part: '26491',
    img: '/assets/products/id_hm810s.jpg',
    featured: true,
    summary:
      'Balanced 5kg concrete demolition breaker built for tile removal, wall chasing, trenching, and continuous renovation work.',
    applications: ['Concrete slab breaking', 'Tile & plaster stripping', 'Wall trenching'],
    specs: [
      { label: 'Rated Power Input', value: '1050W' },
      { label: 'Rated Impacting', value: '2900r/min' },
      { label: 'Weight', value: '5kg' },
      { label: 'Catalogue Ref.', value: 'Page 14' },
    ],
  },
  {
    name: 'Air Compressor',
    category: 'Air Compressors',
    type: 'Air & Lifting',
    model: 'ID AC10',
    part: '17388',
    img: '/assets/products/id_ac10.jpg',
    featured: true,
    summary:
      'Compact 10L direct-drive air compressor ideal for automotive servicing, paint touch-ups, pneumatic nailing, and workshop dust blowing.',
    applications: ['Tyre inflation & servicing', 'Light spray painting', 'Air blow-gun cleaning'],
    specs: [
      { label: 'Motor', value: '1.5kw / 2hp' },
      { label: 'Rating Pressure', value: '8 bar' },
      { label: 'Tank Storage', value: '10L' },
      { label: 'Exhaust Volume', value: '0.12m³/min' },
    ],
  },

  // Additional models across all remaining catalogue categories
  {
    name: 'Marble Cutter',
    category: 'Marble Cutters',
    type: 'Power Tools',
    model: 'ID SA03-110',
    part: '21761',
    img: '/assets/products/id_sa03_110.jpg',
    featured: false,
    summary:
      'Precision 110/125mm stone and tile cutter with durable base plate for marble, granite, and ceramic jobs.',
    applications: ['Marble & granite sizing', 'Ceramic tile cutting', 'Concrete grooving'],
    specs: [
      { label: 'Rated Power Input', value: '1050W' },
      { label: 'No Load Speed', value: '13000r/min' },
      { label: 'Max. Cutting Capacity', value: '34mm' },
      { label: 'Blade Diameter', value: '110/125mm' },
    ],
  },
  {
    name: 'Cut-Off Saw',
    category: 'Cut-Off Saws',
    type: 'Power Tools',
    model: 'ID CO2200',
    part: '26772',
    img: '/assets/products/id_co2200.jpg',
    featured: false,
    summary:
      'Sturdy 355mm (14") metal chop saw engineered for square, burr-free cuts across angle iron, MS pipes, and structural bars.',
    applications: ['Pipe & tube sectioning', 'MS angle & channel cutting', 'Steel yard prep'],
    specs: [
      { label: 'Rated Power Input', value: '2200W' },
      { label: 'No Load Speed', value: '0-3800r/min' },
      { label: 'Max. Disc Diameter', value: '355mm (14")' },
      { label: 'Mitre Cutting Angle', value: '45°' },
    ],
  },
  {
    name: 'Core Drill',
    category: 'Core Drills',
    type: 'Power Tools',
    model: 'ID CDC90',
    part: '26353',
    img: '/assets/products/id_cdc90.jpg',
    featured: false,
    summary:
      'Diamond core drilling system for clean circular openings up to 90mm in concrete walls and HVAC duct routes.',
    applications: ['Plumbing & HVAC coring', 'Electrical conduits', 'Structural sampling'],
    specs: [
      { label: 'Rated Power Input', value: '1350W' },
      { label: 'No Load Speed', value: '0-2300r/min' },
      { label: 'Max. Drilling Dia.', value: '90mm' },
    ],
  },
  {
    name: 'Concrete Mixer',
    category: 'Concrete Mixers',
    type: 'Power Tools',
    model: 'ID CM210C',
    part: '21675',
    img: '/assets/products/id_cm210c.jpg',
    featured: false,
    summary:
      'Gear-type 180L job-site concrete mixer designed for uniform mortar and aggregate batching on construction sites.',
    applications: ['Mortar & concrete batching', 'Masonry contracting', 'Site slab prep'],
    specs: [
      { label: 'Rated Power Input', value: '850W' },
      { label: 'No Load Speed', value: '0-2800r/min' },
      { label: 'Drum Capacity', value: '180L' },
      { label: 'Drum Speed', value: '28r/min' },
    ],
  },
  {
    name: 'Circular Saw',
    category: 'Circular Saws',
    type: 'Power Tools',
    model: 'ID C7',
    part: '26731',
    img: '/assets/products/id_c7.jpg',
    featured: false,
    summary:
      'High-speed 185mm wood cutting circular saw offering clean straight rips, 45° bevel cuts, and consistent power.',
    applications: ['Plywood sheet sizing', 'Timber framing', 'Shuttering carpentry'],
    specs: [
      { label: 'Rated Power Input', value: '1050W' },
      { label: 'No Load Speed', value: '5600r/min' },
      { label: 'Max. Cutting Dia.', value: '64mm' },
      { label: 'Max. Cutting Angle', value: '45°' },
    ],
  },
  {
    name: 'Jigsaw',
    category: 'Jigsaws',
    type: 'Power Tools',
    model: 'ID GST80',
    part: '26024',
    img: '/assets/products/id_gst80.jpg',
    featured: false,
    summary:
      'Precision curved and bevel cutting jigsaw for interior woodworking, laminates, aluminium trim, and custom templates.',
    applications: ['Curved wood cuts', 'Countertop cutouts', 'Bevel trim work'],
    specs: [
      { label: 'Rated Power Input', value: '580W' },
      { label: 'No Load Speed', value: '0-3100r/min' },
      { label: 'Steel / Wood', value: '10mm / 80mm' },
      { label: 'Bevel Cutting Angle', value: '45°' },
    ],
  },
  {
    name: 'Electric Planer',
    category: 'Electric Planers',
    type: 'Power Tools',
    model: 'ID EP82X1',
    part: '27182',
    img: '/assets/products/id_ep82x1.jpg',
    featured: false,
    summary:
      'Smooth-finish 82mm timber planer built for door edge trimming, surface leveling, and chamfering on carpentry lines.',
    applications: ['Door & frame fitting', 'Surface smoothing', 'Edge chamfering'],
    specs: [
      { label: 'Rated Power Input', value: '550W' },
      { label: 'No Load Speed', value: '16000r/min' },
      { label: 'Max. Planing Width', value: '82mm' },
      { label: 'Max. Planing Depth', value: '1mm' },
    ],
  },
  {
    name: 'Orbital Sander',
    category: 'Sanders and Polishers',
    type: 'Power Tools',
    model: 'ID OS100',
    part: '26567',
    img: '/assets/products/id_os100.jpg',
    featured: false,
    summary:
      'Compact orbital finishing sander for consistent paint prep, wood smoothing, and swirl-free workshop surface finishing.',
    applications: ['Wood sanding', 'Auto body prep', 'Paint & varnish smoothing'],
    specs: [
      { label: 'Rated Power Input', value: '150W' },
      { label: 'No Load Speed', value: '12000r/min' },
      { label: 'Pad Size', value: '100x110mm' },
    ],
  },
  {
    name: 'Air Blower',
    category: 'Air Blowers',
    type: 'Air & Lifting',
    model: 'ID BL1100',
    part: '26569',
    img: '/assets/products/id_bl1100.jpg',
    featured: false,
    summary:
      'High-velocity electric blower for clearing sawdust, metal chips, and workshop debris from machines and panels.',
    applications: ['Workshop cleanup', 'Panel dust clearing', 'Machinery maintenance'],
    specs: [
      { label: 'Rated Power Input', value: '500W' },
      { label: 'No Load Speed', value: '0-13000r/min' },
      { label: 'Air Circulation', value: '2.3m³/min' },
    ],
  },
  {
    name: 'Industrial Vacuum Cleaner',
    category: 'Vacuum Cleaners',
    type: 'Air & Lifting',
    model: 'ID VDC15',
    part: '26309',
    img: '/assets/products/id_vdc15.jpg',
    featured: false,
    summary:
      'Stainless-steel tank 15L wet and dry vacuum cleaner built for workshop dust, wood shavings, and liquid recovery.',
    applications: ['Factory floor cleanup', 'Wet & dry extraction', 'Carpentry dust pickup'],
    specs: [
      { label: 'Rated Power Input', value: '1200W' },
      { label: 'Capacity', value: '15L' },
      { label: 'Cooling System', value: 'Recycle' },
    ],
  },
  {
    name: 'Cordless Drill (Li-Ion)',
    category: 'Cordless Drills',
    type: 'Power Tools',
    model: 'ID CL12V',
    part: '20226',
    img: '/assets/products/id_cl12v.jpg',
    featured: false,
    summary:
      'Portable 12V Li-Ion cordless drill driver engineered for fast assembly, overhead work, and cable-free installation.',
    applications: ['Modular furniture', 'Overhead installations', 'Site screwdriving'],
    specs: [
      { label: 'Max. Torque', value: '17Nm' },
      { label: 'No Load Speed', value: '0-600r/min' },
      { label: 'Battery / Capacity', value: '12V / 1.3Ah' },
      { label: 'Charge Time', value: '60min' },
    ],
  },
  {
    name: 'Impact Drill',
    category: 'Impact Drills',
    type: 'Power Tools',
    model: 'ID EID03-13',
    part: '26477',
    img: '/assets/products/id_eid03_13.jpg',
    featured: false,
    summary:
      'Dependable 600W workshop impact drill featuring variable speed and dual rotary/percussion action for steel, wood, and brick.',
    applications: ['Wall anchor drilling', 'Steel bracket mounting', 'General contracting'],
    specs: [
      { label: 'Rated Power Input', value: '600W' },
      { label: 'No Load Speed', value: '0-1450r/min' },
      { label: 'Max. Steel / Wood', value: '13mm / 20mm' },
    ],
  },
  {
    name: 'Hammer Drill',
    category: 'Hammer Drills',
    type: 'Power Tools',
    model: 'ID HD2-20SE',
    part: '21737',
    img: '/assets/products/id_hd2_20se.jpg',
    featured: false,
    summary:
      'Compact 20mm SDS hammer drill ideal for rapid overhead concrete drilling, electrical conduit fixing, and anchoring.',
    applications: ['Concrete dowel holes', 'Electrical fixing', 'Light chipping'],
    specs: [
      { label: 'Rated Power Input', value: '500W' },
      { label: 'No Load Speed', value: '0-850r/min' },
      { label: 'Max. Drilling Dia.', value: '20mm' },
    ],
  },
  {
    name: 'Magnetic Drill',
    category: 'Magnetic Drills',
    type: 'Power Tools',
    model: 'ID EMD16',
    part: '20242',
    img: '/assets/products/id_emd16.jpg',
    featured: false,
    summary:
      'Electromagnetic base core drill built for accurate, vertical hole-making directly on structural steel beams and plates.',
    applications: ['I-beam fabrication', 'PEB steel erection', 'Heavy plate boring'],
    specs: [
      { label: 'Rated Power Input', value: '900W' },
      { label: 'No Load Speed', value: '450r/min' },
      { label: 'Max. Drilling Dia.', value: '16mm' },
      { label: 'Magnetism', value: '11500N' },
      { label: 'Connector', value: 'MT 2 Shank' },
    ],
  },
  {
    name: 'Bench Grinder',
    category: 'Bench Grinders',
    type: 'Power Tools',
    model: 'ID BG150',
    part: '21652',
    img: '/assets/products/id_bg150.jpg',
    featured: false,
    summary:
      'Dual-wheel 150mm bench grinder designed for tool bit sharpening, deburring metal parts, and workshop maintenance.',
    applications: ['Drill bit sharpening', 'Chisel dressing', 'Metal edge deburring'],
    specs: [
      { label: 'Rated Power Input', value: '150W' },
      { label: 'No Load Speed', value: '2950r/min' },
      { label: 'Max. G.W. Diameter', value: '150mm' },
    ],
  },
  {
    name: 'High-Pressure Washer',
    category: 'Pressure Washers',
    type: 'Air & Lifting',
    model: 'ID PW180',
    part: '27457',
    img: '/assets/products/id_pw180.jpg',
    featured: false,
    summary:
      'Heavy-duty 180 bar high-pressure washer for vehicle detailing bays, heavy machinery washing, and industrial floor cleaning.',
    applications: ['Automotive wash bays', 'Equipment cleaning', 'Yard & floor scrubbing'],
    specs: [
      { label: 'Rated Power Input', value: '2200W' },
      { label: 'Max. Working Pressure', value: '180 bar' },
      { label: 'Flow Rate', value: '390 l/h' },
    ],
  },
  {
    name: 'Electric Impact Wrench',
    category: 'Impact Wrenches',
    type: 'Power Tools',
    model: 'ID EW12',
    part: '26380',
    img: '/assets/products/id_ew12.jpg',
    featured: false,
    summary:
      'High-torque electric bolt wrench engineered for rapid tightening and loosening of M8–M12 structural bolts and wheel nuts.',
    applications: ['Steel erection bolting', 'Automotive workshops', 'Heavy plant assembly'],
    specs: [
      { label: 'Rated Power Input', value: '300W' },
      { label: 'No Load Speed', value: '1800r/min' },
      { label: 'Bolt Size', value: 'M8-M12' },
      { label: 'Max. Torque', value: '188Nm' },
    ],
  },
  {
    name: 'Drill & Screw Driver',
    category: 'Drill and Screw Drivers',
    type: 'Power Tools',
    model: 'ID SD8-10',
    part: '21763',
    img: '/assets/products/id_sd8_10.jpg',
    featured: false,
    summary:
      'Compact 250W drill and screwdriver for drywall framing, light steel, wood assembly, and repetitive fastening tasks.',
    applications: ['Gypsum & drywall framing', 'Sheet metal roofing', 'Production assembly'],
    specs: [
      { label: 'Rated Power Input', value: '250W' },
      { label: 'No Load Speed', value: '0-850r/min' },
      { label: 'Max. Steel / Wood', value: '10mm / 20mm' },
    ],
  },
  {
    name: 'Air Impact Wrench',
    category: 'Pneumatic Tools',
    type: 'Air & Lifting',
    model: 'ID AW110',
    part: '20409',
    img: '/assets/products/id_aw110.jpg',
    featured: false,
    summary:
      'Compressed-air impact wrench delivering 75 FT/LB (102 N/M) torque for continuous garage and industrial assembly lines.',
    applications: ['Auto body & service', 'Workshop fastening', 'Production lines'],
    specs: [
      { label: 'Air Consumption', value: '4CFM@90PSI' },
      { label: 'No Load Speed', value: '10000r/min' },
      { label: 'Max. Torque', value: '75FT/LB (102N/M)' },
      { label: 'Square Drive', value: '10mm' },
    ],
  },
  {
    name: 'HVLP Spray Gun',
    category: 'Spray Guns',
    type: 'Air & Lifting',
    model: 'ID H827',
    part: '23308',
    img: '/assets/products/id_h827.jpg',
    featured: false,
    summary:
      'High-volume low-pressure spray gun providing uniform paint atomization, reduced overspray, and smooth finishes.',
    applications: ['Furniture lacquering', 'Automotive refinishing', 'Machinery coating'],
    specs: [
      { label: 'Spray System', value: 'H.V.L.P.' },
      { label: 'Container Capacity', value: '1-Pint' },
      { label: 'Catalogue Ref.', value: 'Page 38' },
    ],
  },
  {
    name: 'Welding Torch',
    category: 'Welding Torches and Regulators',
    type: 'Welding Equipment',
    model: 'ID CT11',
    part: '21485',
    img: '/assets/products/id_ct11.jpg',
    featured: false,
    summary:
      'Precision gas welding and cutting torch built for dependable oxygen-fuel cutting, brazing, and heating tasks.',
    applications: ['Gas cutting & brazing', 'Cylinder pressure work', 'Shop heating'],
    specs: [
      { label: 'Application', value: 'Gas Cutting / Welding' },
      { label: 'Part No.', value: '21485' },
      { label: 'Catalogue Ref.', value: 'Page 43' },
    ],
  },
  {
    name: 'Chain Block Hoist',
    category: 'Chain Blocks and Wire Rope Hoists',
    type: 'Air & Lifting',
    model: 'ID CB-1T–5T',
    part: 'CB-G80',
    img: '/assets/products/id_chain_block.jpg',
    featured: false,
    summary:
      'Professional-quality chain pulley block with G-80 hardened alloy load chain, tested to lift 1.5x additional load.',
    applications: ['Machinery rigging', 'Warehouse lifting', 'Fabrication bay handling'],
    specs: [
      { label: 'Size Range', value: '1 – 5 Ton' },
      { label: 'Load Chain', value: '6mm – 10mm (G-80)' },
      { label: 'Standard Lift', value: '3m / 6m / 10m' },
    ],
  },
  {
    name: 'Ideal Professional Diamond Blade',
    category: 'Diamond Blades',
    type: 'Accessories',
    model: 'ID DB-PRO',
    part: 'DB-045',
    img: '/assets/products/id_diamond_blade.jpg',
    featured: false,
    summary:
      'Diamond blades, cup wheels, and tuck point discs engineered for clean cuts across granite, marble, and concrete.',
    applications: ['Granite & marble cutting', 'Cup wheel grinding', 'Concrete scoring'],
    specs: [
      { label: 'Size Range', value: '2" – 32"' },
      { label: 'Series', value: 'Diamond / Cup / Tuck' },
      { label: 'Catalogue Ref.', value: 'Page 45' },
    ],
  },
  {
    name: 'Cut-Off Wheel (Green Series)',
    category: 'Cutting Wheels and Grinding Wheels',
    type: 'Accessories',
    model: 'ID CW-GREEN',
    part: 'CW-046',
    img: '/assets/products/id_cutting_wheel.jpg',
    featured: false,
    summary:
      'Ideal Green Series reinforced 1Net cut-off discs engineered for clean, fast steel cutting across 4" to 14" machines.',
    applications: ['MS & SS steel cutting', 'Chop saw fabrication', 'Angle grinder slicing'],
    specs: [
      { label: 'Sizes', value: '4", 5", 7", 9", 12", 14"' },
      { label: 'Reinforcement', value: '1Net Green Series' },
      { label: 'Catalogue Ref.', value: 'Page 46' },
    ],
  },
];
