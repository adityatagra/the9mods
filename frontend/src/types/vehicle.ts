
export interface Vehicle {
  id: string;
  manufacturer: string;
  model: string;
  generation: string;
  years: number[];
  variants: string[];
  bodyType: string;
  image: string | null;
  modelPath: string | null;
  available: boolean;
}

export type CustomizationMode = "exterior" | "interior";
