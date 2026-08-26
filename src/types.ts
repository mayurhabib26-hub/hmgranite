export type StoneMaterialType = 'Marble' | 'Granite' | 'Quartzite' | 'Onyx';

export type GraniteCategory =
  | 'All'
  | 'Italian & Exotic Marble'
  | 'Architectural Granite'
  | 'Translucent Quartzite'
  | 'Dark & Black'
  | 'White & Light'
  | 'Exotic & Signature';

export type FinishType = 'Polished' | 'Honed' | 'Leathered' | 'Flamed' | 'Brushed' | 'Bush-Hammered';

export interface GraniteProduct {
  id: string;
  name: string;
  materialType: StoneMaterialType;
  category: GraniteCategory;
  color: string;
  origin: string;
  quarryLocation?: string;
  veinPattern?: string;
  finishes: FinishType[];
  thickness: string[];
  availableSizes: string[];
  absorptionRate: string;
  mohsHardness: string;
  density: string;
  applications: string[];
  description: string;
  architecturalNotes: string;
  mainImage: string;
  slabImage: string;
  macroImage: string;
  interiorImage: string;
  houseRoomType: string;
  houseLocation: string;
  houseDescription: string;
  galleryImages: string[];
  featured?: boolean;
  signature?: boolean;
  paletteColors: string[];
  bookmatched?: boolean;
}

// Alias for convenience
export type StoneProduct = GraniteProduct;

export interface ProjectItem {
  id: string;
  title: string;
  location: string;
  category: 'Residential' | 'Luxury Villas' | 'Hotels' | 'Commercial' | 'Architecture';
  year: string;
  graniteUsed: string[];
  application: string;
  description: string;
  architect?: string;
  mainImage: string;
  gallery: string[];
  highlights: string[];
}

export interface FinishItem {
  id: string;
  name: FinishType;
  tag: string;
  description: string;
  textureFeel: string;
  bestFor: string;
  image: string;
  macroImage: string;
  reflectionLevel: 'High Gloss' | 'Matte Velvet' | 'Tactile Texture' | 'Rough Non-Slip' | 'Soft Satin';
}

export interface ApplicationItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  recommendedGranites: string[];
  image: string;
  secondaryImage: string;
  features: string[];
  idealThickness: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  firmOrCity: string;
  quote: string;
  projectType: string;
  avatar?: string;
}

export interface StatisticItem {
  value: string;
  label: string;
  sublabel: string;
}
