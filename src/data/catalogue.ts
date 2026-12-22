import { AIR_PAINTING_LIFTING_PRODUCTS } from './products/airPaintingLifting';
import { CUTTING_AND_CONSTRUCTION_PRODUCTS } from './products/cuttingAndConstruction';
import { DRILLING_AND_GRINDING_PRODUCTS } from './products/drillingAndGrinding';
import { WELDING_AND_ACCESSORIES_PRODUCTS } from './products/weldingAndAccessories';
import { WOOD_GARDEN_POWER_PRODUCTS } from './products/woodGardenPower';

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
  // Drilling & Grinding (12)
  { name: 'Electric Drills', desc: '6.5mm to 16mm rotary electric drills.', type: 'Power Tools', img: '/assets/products/id_ed02_6rf.webp' },
  { name: 'Angle Drills', desc: 'Compact right-angle steel & wood drills.', type: 'Power Tools', img: '/assets/products/id_ad06_10.webp' },
  { name: 'Impact Drills', desc: '13mm–16mm percussion masonry drills.', type: 'Power Tools', img: '/assets/products/id_eid03_13.webp' },
  { name: 'Hammer Drills', desc: '20mm to 38mm SDS hammer drills.', type: 'Power Tools', img: '/assets/products/id_hd2_26se.webp' },
  { name: 'Rotary Hammers', desc: 'Heavy-duty 45mm concrete rotary hammers.', type: 'Power Tools', img: '/assets/products/id_gsh388.webp' },
  { name: 'Cordless Drills', desc: '3.6V to 18V Li-Ion drill drivers.', type: 'Power Tools', img: '/assets/products/id_cl12v.webp' },
  { name: 'Magnetic Drills', desc: '16mm to 50mm electromagnetic core drills.', type: 'Power Tools', img: '/assets/products/id_emd16.webp' },
  { name: 'Angle Grinders', desc: '100mm to 230mm heavy-duty grinders.', type: 'Power Tools', img: '/assets/products/id_dw8_100.webp' },
  { name: 'Die Grinders', desc: 'High-speed 3mm & 6mm collet die grinders.', type: 'Power Tools', img: '/assets/products/id_dg3.webp' },
  { name: 'Straight Grinders', desc: '125mm heavy straight shaft grinders.', type: 'Power Tools', img: '/assets/products/id_gq125.webp' },
  { name: 'Power Carvers', desc: 'Flexible-shaft rotary carving tools.', type: 'Power Tools', img: '/assets/products/id_hdg6.webp' },
  { name: 'Bench Grinders', desc: '150mm to 250mm dual-wheel bench grinders.', type: 'Power Tools', img: '/assets/products/id_bg150.webp' },

  // Cutting & Construction (13)
  { name: 'Marble Cutters', desc: '110mm to 180mm wet & dry stone cutters.', type: 'Power Tools', img: '/assets/products/id_sa03_110.webp' },
  { name: 'Manual Tile Cutters', desc: '24" to 48" vitrified tile cutters.', type: 'Power Tools', img: '/assets/products/id_htc24_36_48.webp' },
  { name: 'Groove Cutters & Wall Chasers', desc: 'Multi-blade brick & concrete chasers.', type: 'Power Tools', img: '/assets/products/id_gc135.webp' },
  { name: 'Slab Cutters', desc: '305mm–335mm deep stone slab cutters.', type: 'Power Tools', img: '/assets/products/id_cm12ysb.webp' },
  { name: 'Drill Stands', desc: 'Precision vertical drill press stands.', type: 'Power Tools', img: '/assets/products/id_cds13.webp' },
  { name: 'Grinder Stands', desc: 'Angle grinder cutting support stands.', type: 'Power Tools', img: '/assets/products/id_gs45c.webp' },
  { name: 'Mini Bench Drills', desc: 'Compact bench-top drilling machines.', type: 'Power Tools', img: '/assets/products/id_bds13.webp' },
  { name: 'Cut-Off Saws', desc: '205mm to 400mm metal chop saws.', type: 'Power Tools', img: '/assets/products/id_co2200.webp' },
  { name: 'Mitre Saws', desc: '255mm to 355mm compound mitre saws.', type: 'Power Tools', img: '/assets/products/id_msm255.webp' },
  { name: 'Demolition Hammers', desc: '5kg to 16.5kg concrete breakers.', type: 'Power Tools', img: '/assets/products/id_hm810s.webp' },
  { name: 'Core Drills', desc: '90mm to 280mm diamond core drills.', type: 'Power Tools', img: '/assets/products/id_cdc90.webp' },
  { name: 'Concrete Mixers', desc: '180L gear & barrow type mixers.', type: 'Power Tools', img: '/assets/products/id_cm210c.webp' },
  { name: 'Concrete Vibrators & Shafts', desc: '850W–2HP vibrators & poker shafts.', type: 'Power Tools', img: '/assets/products/id_vr850.webp' },

  // Wood, Garden, Power & Finishing (26)
  { name: 'Circular Saws', desc: '180mm to 350mm wood cutting saws.', type: 'Power Tools', img: '/assets/products/id_c7.webp' },
  { name: 'Jigsaws', desc: '580W–710W curved & bevel jigsaws.', type: 'Power Tools', img: '/assets/products/id_gst80.webp' },
  { name: 'Electric Planers', desc: '82mm to 110mm timber planers.', type: 'Power Tools', img: '/assets/products/id_ep82x1.webp' },
  { name: 'Wood Routers', desc: '900W to 1850W plunge & edge routers.', type: 'Power Tools', img: '/assets/products/id_wr8e.webp' },
  { name: 'Wood Trimmers', desc: '350W–550W laminate flush trimmers.', type: 'Power Tools', img: '/assets/products/id_wtm6.webp' },
  { name: 'Reciprocating Saws', desc: '30mm stroke demolition saber saws.', type: 'Power Tools', img: '/assets/products/id_rs30.webp' },
  { name: 'Electric Tackers', desc: 'Type 53 staple & brad nailers.', type: 'Power Tools', img: '/assets/products/id_gt13.webp' },
  { name: 'Electric Chain Saws', desc: '1650W–2200W corded timber chainsaws.', type: 'Power Tools', img: '/assets/products/id_es405n.webp' },
  { name: 'Gasoline Chain Saws', desc: '58cc–62cc heavy petrol chainsaws.', type: 'Power Tools', img: '/assets/products/id_5800.webp' },
  { name: 'Brush Cutters', desc: '35cc–52cc side & backpack cutters.', type: 'Power Tools', img: '/assets/products/id_bc280.webp' },
  { name: 'Auger Drill Machines', desc: '52cc earth augers for 100–300mm pits.', type: 'Power Tools', img: '/assets/products/id_ad600.webp' },
  { name: 'Lawn Mowers & Hedge Trimmers', desc: 'Petrol mowers & double-edge trimmers.', type: 'Power Tools', img: '/assets/products/id_lm1800.webp' },
  { name: 'Power Tillers', desc: 'Compact petrol soil tillers.', type: 'Power Tools', img: '/assets/products/id_pt24.webp' },
  { name: 'Generators', desc: '0.8kW–8.8kW petrol, diesel & welder sets.', type: 'Power Tools', img: '/assets/products/id_pg1200.webp' },
  { name: 'Gasoline Water Pumps', desc: '1.5" to 4" 7.5HP dewatering pumps.', type: 'Power Tools', img: '/assets/products/id_pw38.webp' },
  { name: 'Gasoline Engines', desc: '7.0HP 212cc 4-stroke utility engines.', type: 'Power Tools', img: '/assets/products/id_pew170.webp' },
  { name: 'Orbital & Flat Sanders', desc: '150W–520W finishing sheet sanders.', type: 'Power Tools', img: '/assets/products/id_os100.webp' },
  { name: 'Rotary & Belt Sanders', desc: 'Random-orbit & 100×610mm belt sanders.', type: 'Power Tools', img: '/assets/products/id_gex150h.webp' },
  { name: 'Disc & Sander Polishers', desc: '150mm–180mm polishers & roller drum.', type: 'Power Tools', img: '/assets/products/id_ds150.webp' },
  { name: 'Drywall Sanders', desc: '180mm & 225mm ceiling/wall sanders.', type: 'Power Tools', img: '/assets/products/id_dws225.webp' },
  { name: 'Heat Guns', desc: '2000W–2200W dual-stage hot air guns.', type: 'Power Tools', img: '/assets/products/id_hg2000.webp' },
  { name: 'Chain Sharpeners', desc: 'Bench-mount chainsaw tooth grinders.', type: 'Power Tools', img: '/assets/products/id_cs100.webp' },
  { name: 'Electric Mixers', desc: '800W–1800W paint & putty mixers.', type: 'Power Tools', img: '/assets/products/id_em160s.webp' },
  { name: 'Electric Nibblers & Shears', desc: '620W sheet metal nibblers & shears.', type: 'Power Tools', img: '/assets/products/id_nib32.webp' },
  { name: 'Impact Wrenches', desc: '188Nm to 588Nm electric bolt wrenches.', type: 'Power Tools', img: '/assets/products/id_ew12.webp' },
  { name: 'Drill and Screw Drivers', desc: 'Drywall, self-drilling & machine drivers.', type: 'Power Tools', img: '/assets/products/id_sd8_10.webp' },

  // Air, Painting, Cleaning & Lifting (13)
  { name: 'Air Blowers', desc: '480W–850W workshop dust blowers.', type: 'Air & Lifting', img: '/assets/products/id_bl1100.webp' },
  { name: 'Vacuum Cleaners', desc: '15L to 50L wet/dry & HEPA tank vacs.', type: 'Air & Lifting', img: '/assets/products/id_vdc15.webp' },
  { name: 'Pressure Washers', desc: '130 to 300 bar high-pressure washers.', type: 'Air & Lifting', img: '/assets/products/id_pw180.webp' },
  { name: 'Air Die Grinders', desc: 'Mini & extended pneumatic die grinders.', type: 'Air & Lifting', img: '/assets/products/id_adg66.webp' },
  { name: 'Air Orbital Sanders', desc: '5" & 6" pneumatic palm sanders.', type: 'Air & Lifting', img: '/assets/products/id_aos55.webp' },
  { name: 'Air Impact Wrenches', desc: '75 to 1602 FT/LB pneumatic wrenches.', type: 'Air & Lifting', img: '/assets/products/id_aw110.webp' },
  { name: 'Air Drills, Ratchets & Grinders', desc: 'Air ratchet, angle grinder & air drill.', type: 'Air & Lifting', img: '/assets/products/id_ar1013.webp' },
  { name: 'Air Nailers', desc: 'Pneumatic brad & finish nailers.', type: 'Air & Lifting', img: '/assets/products/id_anf50.webp' },
  { name: 'Air Compressors', desc: '10L to 50L direct & silent oil-free.', type: 'Air & Lifting', img: '/assets/products/id_ac10.webp' },
  { name: 'Spray Guns & Painting Equipment', desc: 'HVLP, foam, electric & airless sprayers.', type: 'Air & Lifting', img: '/assets/products/id_h827.webp' },
  { name: 'Manual & Battery Sprayers', desc: '16L manual & 12V battery sprayers.', type: 'Air & Lifting', img: '/assets/products/id_ms16.webp' },
  { name: 'Grease Dispensers', desc: '5kg & 10kg bucket grease dispensers.', type: 'Air & Lifting', img: '/assets/products/id_gb5.webp' },
  { name: 'Chain Blocks and Wire Rope Hoists', desc: '1–5 Ton chain blocks & electric hoists.', type: 'Air & Lifting', img: '/assets/products/id_chain_block.webp' },

  // Welding Equipment (5)
  { name: 'ARC Welding Machines', desc: 'Single, dual & 3-phase 200A–400A welders.', type: 'Welding Equipment', img: '/assets/products/id_a220fc.webp' },
  { name: 'ARC+TIG & MIG Welders', desc: 'Dual ARC+TIG & 500A industrial MIG.', type: 'Welding Equipment', img: '/assets/products/id_ta300s3.webp' },
  { name: 'IGBT Welding Machines', desc: 'Compact inverter & dual-voltage welders.', type: 'Welding Equipment', img: '/assets/products/id_g250a_ii.webp' },
  { name: 'Transformer Welding Machines', desc: 'Heavy-duty AC 200A–250A transformers.', type: 'Welding Equipment', img: '/assets/products/id_e200a.webp' },
  { name: 'Welding Torches and Regulators', desc: 'Gas torches, cutting nozzles & regulators.', type: 'Welding Equipment', img: '/assets/products/id_ct11.webp' },

  // Accessories & Consumables (5)
  { name: 'Diamond Blades', desc: '2"–32" diamond blades & glass wheels.', type: 'Accessories', img: '/assets/products/id_db_ideal_pro.webp' },
  { name: 'TCT Blades', desc: '4"–14" wood & aluminium TCT blades.', type: 'Accessories', img: '/assets/products/id_tct_gold.webp' },
  { name: 'Cutting Wheels and Grinding Wheels', desc: '1Net & 2Net 4"–14" steel cut-off discs.', type: 'Accessories', img: '/assets/products/id_cow_green.webp' },
  { name: 'Grinding & Abrasive Discs', desc: 'DC, GC, WA, flap, velcro & water paper.', type: 'Accessories', img: '/assets/products/id_dc_green.webp' },
  { name: 'Saw Chains & Guide Bars', desc: '16", 18" & 22" chainsaw bars & chains.', type: 'Accessories', img: '/assets/products/id_saw_chain.webp' },
];

export const PRODUCTS: Product[] = [
  ...DRILLING_AND_GRINDING_PRODUCTS,
  ...CUTTING_AND_CONSTRUCTION_PRODUCTS,
  ...WOOD_GARDEN_POWER_PRODUCTS,
  ...AIR_PAINTING_LIFTING_PRODUCTS,
  ...WELDING_AND_ACCESSORIES_PRODUCTS,
];

export const CATEGORY_COUNTS: Record<string, number> = PRODUCTS.reduce<Record<string, number>>(
  (acc, product) => {
    acc[product.category] = (acc[product.category] ?? 0) + 1;
    return acc;
  },
  {}
);
