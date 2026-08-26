import { ApplicationItem, StatisticItem, TestimonialItem } from '../types';

export const APPLICATIONS_DATA: ApplicationItem[] = [
  {
    id: 'app-kitchens',
    title: 'Luxury Kitchens & Islands',
    subtitle: 'Culinary Monoliths & Waterfall Edges',
    description: 'Natural granite offers supreme heat resistance, scratch immunity, and imperviousness to acidic citrus and wine. From monolithic 5-meter cantilevered islands to integrated stone sinks and seamless splashbacks, our slabs elevate kitchen design into monumental sculpture.',
    recommendedGranites: ['Absolute Black (Honed)', 'Imperial White', 'Titanium Gold', 'Steel Grey (Leathered)'],
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85',
    features: ['Withstands hot cookware up to 600°C without scorch marks', 'Mitered 40mm to 80mm architectural edge build-ups', 'Zero micro-fissure resin impregnation treatment'],
    idealThickness: '20mm & 30mm calibrated slabs'
  },
  {
    id: 'app-bathrooms',
    title: 'Bathrooms & Private Spas',
    subtitle: 'Sanctuaries of Organic Stillness',
    description: 'Transforming ensuite baths into private mineral sanctuaries. Slabs with low water absorption rates provide lifelong resistance to steam, humidity, and cosmetics. Monolithic carved basins, bookmatched shower feature walls, and honed heated stone floors.',
    recommendedGranites: ['Alaska White', 'Black Galaxy', 'Verde Emerald Galaxy', 'Moon White'],
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1600&q=85',
    features: ['Non-porous sealing prevents watermarks and soap scum accumulation', 'Honed or brushed finish for slip-safe wet areas', 'Bookmatched slab layouts matched by millimeter laser guidance'],
    idealThickness: '20mm for vertical walls, 30mm for vanities'
  },
  {
    id: 'app-flooring',
    title: 'Architectural Flooring & Paving',
    subtitle: 'Timeless Foundation for Grand Spaces',
    description: 'For monumental foyers, hotel lobbies, and luxury villa galleries, our precision-calibrated granite floor tiles and bookmatched slabs create an unbroken plane of natural elegance that withstands centuries of foot traffic.',
    recommendedGranites: ['Steel Grey', 'Tan Brown', 'Imperial White', 'Absolute Black'],
    image: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1600&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85',
    features: ['Superior abrasion resistance exceeding all ceramic and engineered tiles', 'Calibrated ±0.5mm thickness for hair-thin 1mm grout lines', 'High thermal conductivity for hydronic underfloor heating systems'],
    idealThickness: '15mm, 20mm, or 30mm pavers'
  },
  {
    id: 'app-staircases',
    title: 'Staircases & Floating Treads',
    subtitle: 'Sculptural Elevation Across Levels',
    description: 'Monolithic solid-stone treads, cantilevered floating steps with integrated LED channel cuts, and curved spiral staircases crafted from single continuous slabs that preserve mineral grain continuity across every rise and run.',
    recommendedGranites: ['Absolute Black', 'Imperial White', 'Steel Grey', 'Titanium Gold'],
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=85',
    features: ['Concealed steel structural mounting slots pre-machined at atelier', 'Laser-etched anti-slip tread grooves', 'Continuous grain bookmatching between riser and tread'],
    idealThickness: '30mm, 40mm, or 60mm solid stone blocks'
  },
  {
    id: 'app-commercial',
    title: 'Hotels & Commercial Spaces',
    subtitle: 'Authority & Prestige for Landmark Architecture',
    description: 'From monumental 10-meter reception desks in financial headquarters to luxury hotel bar counters, executive boardrooms, and elevator portals, our stone delivers an unmistakable impression of permanence and prestige.',
    recommendedGranites: ['Black Galaxy', 'Titanium Gold', 'Steel Grey', 'Coffee Brown'],
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=85',
    features: ['High-capacity volume supply with batch consistency across thousands of square meters', 'Class A fireproof natural stone classification', 'Pre-treated with commercial oleophobic sealants'],
    idealThickness: '20mm & 30mm cut-to-order'
  },
  {
    id: 'app-facades',
    title: 'Exterior Architecture & Facades',
    subtitle: 'Enduring Beauty Against Nature’s Elements',
    description: 'Engineered for exterior rainscreen cladding, grand entrance archways, ventilated curtain walls, and landscape architecture. Natural granite is impervious to frost, acid rain, thermal shock, and UV fading.',
    recommendedGranites: ['Imperial Red', 'Steel Grey (Flamed)', 'Absolute Black', 'Imperial White'],
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1600&q=85',
    features: ['Zero degradation under extreme freeze-thaw cycles (-40°C to +80°C)', 'Custom kerf cutting for mechanical anchor clip systems', 'Thermal flamed and bush-hammered finish options'],
    idealThickness: '30mm & 40mm structural facade panels'
  }
];

export const CRAFTSMANSHIP_STAGES = [
  {
    number: '01',
    title: 'Selective Quarrying',
    subtitle: 'Geological Curation',
    description: 'Our master geologists inspect and hand-select only the top 5% of raw granite blocks from proprietary quarry faces in the Deccan Plateau, Scandinavia, and Brazil, testing for crystal purity, density, and chromatic integrity.',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=85'
  },
  {
    number: '02',
    title: 'Diamond Multi-Wire Slicing',
    subtitle: 'Micro-Tolerant Gang-sawing',
    description: 'Extracted blocks are sliced using computerized Italian diamond wire saws at micro-millimeter precision, guaranteeing perfectly flat, stress-free jumbo slabs with zero micro-fracturing.',
    image: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=1200&q=85'
  },
  {
    number: '03',
    title: 'Resin Vacuum Curing',
    subtitle: 'Deep Molecular Stabilization',
    description: 'Slabs undergo automated robotic resin stabilization under high vacuum, sealing invisible micro-pores with optical-grade thermoset polymers before curing in temperature-controlled kilns.',
    image: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=1200&q=85'
  },
  {
    number: '04',
    title: 'Artisanal Surface Finishing',
    subtitle: 'Bespoke Tactile Processing',
    description: 'Our multi-head polishing lines and master stone artisans apply diamond abrasive pads, antique brushes, or thermal flame jets to achieve desired finishes from high-gloss mirror reflections to velvety suede leathering.',
    image: 'https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?auto=format&fit=crop&w=1200&q=85'
  },
  {
    number: '05',
    title: 'Ultrasonic & Visual QC',
    subtitle: '100% Defect-Free Certification',
    description: 'Every slab is measured with 3D laser topography, scanned ultrasonically for structural continuity, and assigned a unique digital QR provenance certificate documenting its exact dimensions and quarry block origin.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=85'
  },
  {
    number: '06',
    title: 'Crated Global Logistics',
    subtitle: 'White-Glove Delivery',
    description: 'Slabs are cushioned in fumigated, heavy-duty marine timber A-frames with protective film and moisture barriers, tracked via GPS, and delivered directly to your job site or architectural fabrication studio worldwide.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85'
  }
];

export const TRUST_STATISTICS: StatisticItem[] = [
  { value: '25+', label: 'Years of Atelier Excellence', sublabel: 'Family-owned natural stone legacy' },
  { value: '120+', label: 'Curated Granite Varieties', sublabel: 'Direct quarry-sourced slabs in inventory' },
  { value: '1,400+', label: 'Masterpiece Projects Delivered', sublabel: 'Private villas, 5-star hotels & penthouses' },
  { value: '38+', label: 'Countries & Global Cities', sublabel: 'Seamless international export logistics' }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 't-1',
    name: 'Matteo Moretti',
    role: 'Principal Architect',
    firmOrCity: 'Studio Architettura Milano',
    quote: 'For our Lake Como and Geneva residential projects, Aurelia Stone has been our premier partner. Their slab calibration is second to none, and their bookmatching of Imperial White was executed with astronomical precision.',
    projectType: 'Luxury Villa Private Estate'
  },
  {
    id: 't-2',
    name: 'Elena Rostova',
    role: 'Design Director',
    firmOrCity: 'Atelier Rostova, London & Dubai',
    quote: 'The depth and crystalline fire in their Titanium Gold and Absolute Black slabs are impossible to replicate with artificial porcelain or quartz. You are installing a million years of natural geological art.',
    projectType: 'Penthouse & Hospitality Suites'
  },
  {
    id: 't-3',
    name: 'Julian Vance',
    role: 'Master Luxury Builder',
    firmOrCity: 'Vance Custom Homes, Los Angeles',
    quote: 'Finding monolithic granite slabs over 3.2 meters long with zero structural fissures used to be a headache. Aurelia delivers museum-grade stone directly to our crane rigs on schedule, every single time.',
    projectType: 'Bel-Air Architectural Compounds'
  },
  {
    id: 't-4',
    name: 'Sophia Chen',
    role: 'Senior Interior Architect',
    firmOrCity: 'Studio SC, Singapore',
    quote: 'Their tactile leathered and honed finishes give our minimalist interiors a calm, organic soul. The sample boxes arrived in our studio within 48 hours, beautifully curated for our client presentation.',
    projectType: 'Boutique Resort & Spa'
  }
];

export const INSTAGRAM_POSTS = [
  {
    id: 'ig-1',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=85',
    title: 'Monolithic Kitchen Centerpiece in Absolute Black',
    tag: '#AureliaStone #GraniteKitchen'
  },
  {
    id: 'ig-2',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=85',
    title: 'Macro Crystalline Quartz Veins in Titanium Gold',
    tag: '#RawEarth #NaturalStone'
  },
  {
    id: 'ig-3',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=85',
    title: 'Bookmatched Alaska White Fireplace Monolith',
    tag: '#BespokeInteriors #Penthouse'
  },
  {
    id: 'ig-4',
    image: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=800&q=85',
    title: 'Precision Diamond Multi-Wire Gang-Sawing at Atelier',
    tag: '#StoneCraftsmanship #Engineering'
  },
  {
    id: 'ig-5',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=85',
    title: 'Master Ensuite in Honed Verde Emerald Granite',
    tag: '#LuxurySpa #BathroomArchitecture'
  },
  {
    id: 'ig-6',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=85',
    title: 'Lakeside Infinity Pool Deck in Flamed Steel Grey',
    tag: '#ExteriorArchitecture #VillaLife'
  }
];

export const COMPANY_INFO = {
  name: 'AURELIA STONE',
  tagline: 'Stone That Defines Luxury.',
  description: 'Producers and curators of the world’s finest natural granite slabs and architectural stone surfaces, sourced directly from pristine geological formations for distinguished residences and landmarks.',
  phone: '+1 (800) 842-7866',
  intlPhone: '+44 20 7946 0912',
  whatsapp: '+1 800 842 7866',
  email: 'concierge@aureliastone.com',
  tradeEmail: 'architects@aureliastone.com',
  showroomAddress: 'Aurelia Stone Atelier, 480 Design Pavilion Avenue, Suite 100, Architectural Design District',
  quarryOffices: 'Milan • Verona • London • New York • Bengaluru',
  hours: 'Monday – Friday: 08:30 – 18:30 | Saturday: By Appointment | Sunday: Closed',
  instagram: 'https://instagram.com/aurelia.stone.luxury',
  facebook: 'https://facebook.com/aureliastoneluxury',
  linkedin: 'https://linkedin.com/company/aurelia-stone'
};
