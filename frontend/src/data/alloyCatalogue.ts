
export interface Alloy {
  id: string;
  name: string;
  description: string;
  modelPath: string | null;
  thumbnailPath: string | null;
  defaultColor: string;
  diameter: number;
  width: number;
  materialName: string;
  triangles: number;

  // PRICING
  pricePerWheel: number;
  installationCost: number;
}

// ==========================================
// GLOBAL PRICING CONFIGURATION
// ==========================================

export const ALLOY_CURRENCY = "INR";

export const ALLOY_SET_QUANTITY = 4;

export const STANDARD_INSTALLATION_COST = 2000;

export const ALLOY_PRICING_LABEL =
  "Estimated catalogue pricing";

// ==========================================
// PREMIUM ALLOY COLLECTION
// ==========================================

export const ALLOY_CATALOGUE: Alloy[] = [

  // ========================================
  // FACTORY ORIGINAL
  // ========================================

  {
    id: "factory",
    name: "Factory Original",
    description: "Original Volkswagen alloy wheels",

    modelPath: null,
    thumbnailPath: null,

    defaultColor: "#b8b8b8",

    diameter: 0.46135,
    width: 0.164658,

    materialName: "",
    triangles: 0,

    pricePerWheel: 0,
    installationCost: 0,
  },

  // ========================================
  // GT SPORT
  // ========================================

  {
    id: "gt-sport",
    name: "GT Sport",
    description: "Classic five-spoke performance design",

    modelPath:
      "/assets/alloys/optimized/gt-sport.glb",

    thumbnailPath:
      "/assets/alloys/thumbnails/gt-sport.webp",

    defaultColor: "#bfc2c7",

    diameter: 0.46135,
    width: 0.164658,

    materialName: "Alloy_Customizable",
    triangles: 10136,

    pricePerWheel: 8500,
    installationCost: STANDARD_INSTALLATION_COST,
  },

  // ========================================
  // SHADOW X
  // ========================================

  {
    id: "shadow-x",
    name: "Shadow X",
    description: "Aggressive dark sport styling",

    modelPath:
      "/assets/alloys/optimized/shadow-x.glb",

    thumbnailPath:
      "/assets/alloys/thumbnails/shadow-x.webp",

    defaultColor: "#202024",

    diameter: 0.46135,
    width: 0.164658,

    materialName: "Alloy_Customizable",
    triangles: 11236,

    pricePerWheel: 11000,
    installationCost: STANDARD_INSTALLATION_COST,
  },

  // ========================================
  // TRACK PRO
  // ========================================

  {
    id: "track-pro",
    name: "Track Pro",
    description: "Motorsport-inspired alloy design",

    modelPath:
      "/assets/alloys/optimized/track-pro.glb",

    thumbnailPath:
      "/assets/alloys/thumbnails/track-pro.webp",

    defaultColor: "#555960",

    diameter: 0.46135,
    width: 0.164658,

    materialName: "Alloy_Customizable",
    triangles: 11236,

    pricePerWheel: 12500,
    installationCost: STANDARD_INSTALLATION_COST,
  },

  // ========================================
  // FORGED GOLD
  // ========================================

  {
    id: "forged-gold",
    name: "Forged Gold",
    description: "Premium gold multi-spoke design",

    modelPath:
      "/assets/alloys/optimized/forged-gold.glb",

    thumbnailPath:
      "/assets/alloys/thumbnails/forged-gold.webp",

    defaultColor: "#b58b35",

    diameter: 0.46135,
    width: 0.164658,

    materialName: "Alloy_Customizable",
    triangles: 11676,

    pricePerWheel: 16500,
    installationCost: STANDARD_INSTALLATION_COST,
  },

  // ========================================
  // DIAMOND CUT
  // ========================================

  {
    id: "diamond-cut",
    name: "Diamond Cut",
    description: "Precision-inspired metallic styling",

    modelPath:
      "/assets/alloys/optimized/diamond-cut.glb",

    thumbnailPath:
      "/assets/alloys/thumbnails/diamond-cut.webp",

    defaultColor: "#c5c8cc",

    diameter: 0.46135,
    width: 0.164658,

    materialName: "Alloy_Customizable",
    triangles: 11236,

    pricePerWheel: 14000,
    installationCost: STANDARD_INSTALLATION_COST,
  },

  // ========================================
  // TURBINE RS
  // ========================================

  {
    id: "turbine-rs",
    name: "Turbine RS",
    description: "Dynamic turbine-inspired spoke design",

    modelPath:
      "/assets/alloys/optimized/turbine-rs.glb",

    thumbnailPath:
      "/assets/alloys/thumbnails/turbine-rs.webp",

    defaultColor: "#747980",

    diameter: 0.46135,
    width: 0.164658,

    materialName: "Alloy_Customizable",
    triangles: 12060,

    pricePerWheel: 15000,
    installationCost: STANDARD_INSTALLATION_COST,
  },

];

// ==========================================
// ALLOY SURFACE FINISHES
// ==========================================

export const ALLOY_FINISHES = [

  {
    name: "Metallic",
    metallic: 0.85,
    roughness: 0.25,
  },

  {
    name: "Glossy",
    metallic: 0.65,
    roughness: 0.12,
  },

  {
    name: "Satin",
    metallic: 0.6,
    roughness: 0.42,
  },

  {
    name: "Matte",
    metallic: 0.3,
    roughness: 0.8,
  },

];

// ==========================================
// FIND ALLOY BY ID
// ==========================================

export function getAlloy(id: string): Alloy {

  return (
    ALLOY_CATALOGUE.find(
      (alloy) => alloy.id === id
    ) ?? ALLOY_CATALOGUE[0]
  );

}

// ==========================================
// FORMAT INDIAN CURRENCY
// ==========================================

export function formatAlloyPrice(
  amount: number
): string {

  return new Intl.NumberFormat("en-IN", {

    style: "currency",
    currency: ALLOY_CURRENCY,
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,

  }).format(amount);

}

// ==========================================
// CALCULATE SET OF FOUR PRICE
// ==========================================

export function getAlloySetPrice(
  alloyId: string
): number {

  const alloy = getAlloy(alloyId);

  return (
    alloy.pricePerWheel * ALLOY_SET_QUANTITY
  );

}

// ==========================================
// ALLOY PRICE BREAKDOWN
// ==========================================

export interface AlloyPriceBreakdown {

  alloyId: string;
  alloyName: string;

  pricePerWheel: number;
  quantity: number;

  subtotal: number;
  installationCost: number;

  total: number;

}

// ==========================================
// COMPLETE ALLOY BUILD ESTIMATE
// ==========================================

export function calculateAlloyPrice(

  alloyId: string,

  includeInstallation: boolean = true

): AlloyPriceBreakdown {

  const alloy = getAlloy(alloyId);

  const isFactory = alloy.id === "factory";

  const quantity = isFactory
    ? 0
    : ALLOY_SET_QUANTITY;

  const subtotal =
    alloy.pricePerWheel * quantity;

  const installationCost =
    includeInstallation && !isFactory
      ? alloy.installationCost
      : 0;

  const total =
    subtotal + installationCost;

  return {

    alloyId: alloy.id,
    alloyName: alloy.name,

    pricePerWheel: alloy.pricePerWheel,
    quantity,

    subtotal,
    installationCost,

    total,

  };

}
