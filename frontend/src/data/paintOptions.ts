
export interface PaintColor {
  name: string;
  hex: string;
}

export interface PaintFinish {
  name: string;
  metallic: number;
  roughness: number;
  clearcoat: number;
}

export const PAINT_COLORS: PaintColor[] = [
  { name: "Metallic Red", hex: "#b51b2b" },
  { name: "Deep Black", hex: "#151515" },
  { name: "Pearl White", hex: "#eeeeee" },
  { name: "Racing Blue", hex: "#174b9c" },
  { name: "Gunmetal Grey", hex: "#666970" },
  { name: "British Green", hex: "#174c38" },
  { name: "Champagne Gold", hex: "#b5a078" },
  { name: "Midnight Purple", hex: "#39234f" },
  { name: "Nardo Grey", hex: "#8b9094" },
  { name: "Sunset Orange", hex: "#e65c00" },
  { name: "Frozen Silver", hex: "#b8bec5" },
  { name: "Electric Yellow", hex: "#e9d500" },
  { name: "Miami Blue", hex: "#00a8cc" },
  { name: "Burgundy", hex: "#641c34" },
  { name: "Olive Green", hex: "#535b32" },
  { name: "Rose Gold", hex: "#b76e79" },
];

export const PAINT_FINISHES: PaintFinish[] = [
  {
    name: "Metallic",
    metallic: 0.65,
    roughness: 0.25,
    clearcoat: 0.8,
  },
  {
    name: "Glossy",
    metallic: 0.1,
    roughness: 0.12,
    clearcoat: 1,
  },
  {
    name: "Satin",
    metallic: 0.3,
    roughness: 0.45,
    clearcoat: 0.2,
  },
  {
    name: "Matte",
    metallic: 0.05,
    roughness: 0.85,
    clearcoat: 0,
  },
  {
    name: "Chrome",
    metallic: 1,
    roughness: 0.05,
    clearcoat: 0,
  },
  {
    name: "Pearlescent Preview",
    metallic: 0.45,
    roughness: 0.18,
    clearcoat: 1,
  },
];

export function isValidHex(hex: string): boolean {
  return /^#[0-9A-Fa-f]{6}$/.test(hex);
}
