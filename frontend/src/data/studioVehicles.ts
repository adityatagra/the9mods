
export interface StudioVehicle {
  id: string;
  manufacturer: string;
  model: string;
  supportedYears: number[];
  supportedVariants: string[];
  modelPath: string;
  paintMaterials: string[];
  defaultColor: string;
  defaultMetallic: number;
  defaultRoughness: number;
  defaultClearcoat: number;
  exteriorAvailable: boolean;
  interiorAvailable: boolean;
}

export const studioVehicles: Record<string, StudioVehicle> = {
  "volkswagen-virtus": {
    id: "volkswagen-virtus",
    manufacturer: "Volkswagen",
    model: "Virtus",

    supportedYears: [2022],
    supportedVariants: ["GT"],

    modelPath:
      "/assets/models/volkswagen-virtus/volkswagen-virtus.glb",

    paintMaterials: ["primary"],

    defaultColor: "#b51b2b",
    defaultMetallic: 0.65,
    defaultRoughness: 0.25,
    defaultClearcoat: 0.8,

    exteriorAvailable: true,
    interiorAvailable: false,
  },
};

export function getStudioVehicle(
  id: string,
  year: string,
  variant: string,
  mode: "exterior" | "interior"
): StudioVehicle | null {
  const vehicle = studioVehicles[id];

  if (!vehicle) return null;

  if (!vehicle.supportedYears.includes(Number(year))) {
    return null;
  }

  if (!vehicle.supportedVariants.includes(variant)) {
    return null;
  }

  if (mode === "exterior" && !vehicle.exteriorAvailable) {
    return null;
  }

  if (mode === "interior" && !vehicle.interiorAvailable) {
    return null;
  }

  return vehicle;
}
