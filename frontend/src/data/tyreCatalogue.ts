
export interface Tyre {
  id: string;
  name: string;
  description: string;
  modelPath: string | null;
  thumbnailPath: string | null;
  diameter: number;
  width: number;
  triangles: number;
  pricePerTyre: number;
}

const TYRE_DIAMETER = 0.661548;
const TYRE_WIDTH = 0.186132;

export const TYRE_CATALOGUE: Tyre[] = [
  {
    id: "factory",
    name: "Factory Original",
    description: "Original manufacturer tyres",
    modelPath: null,
    thumbnailPath: null,
    diameter: TYRE_DIAMETER,
    width: TYRE_WIDTH,
    triangles: 0,
    pricePerTyre: 0,
  },
  {
    id: "comfort-touring",
    name: "Comfort Touring",
    description: "Touring-inspired symmetrical tread design",
    modelPath: "/assets/tyres/v4/comfort-touring.glb",
    thumbnailPath: "/assets/tyres/thumbnails/comfort-touring.webp",
    diameter: TYRE_DIAMETER,
    width: TYRE_WIDTH,
    triangles: 35000,
    pricePerTyre: 6500,
  },
  {
    id: "sport-performance",
    name: "Sport Performance",
    description: "Sport-inspired asymmetric tread design",
    modelPath: "/assets/tyres/v4/sport-performance.glb",
    thumbnailPath: "/assets/tyres/thumbnails/sport-performance.webp",
    diameter: TYRE_DIAMETER,
    width: TYRE_WIDTH,
    triangles: 35000,
    pricePerTyre: 9500,
  },
  {
    id: "track-pro",
    name: "Track Pro",
    description: "Track-inspired semi-slick tread design",
    modelPath: "/assets/tyres/v4/track-pro.glb",
    thumbnailPath: "/assets/tyres/thumbnails/track-pro.webp",
    diameter: TYRE_DIAMETER,
    width: TYRE_WIDTH,
    triangles: 34998,
    pricePerTyre: 14500,
  },
  {
    id: "wet-grip",
    name: "Wet Grip",
    description: "Directional V-shaped tread design",
    modelPath: "/assets/tyres/v4/wet-grip.glb",
    thumbnailPath: "/assets/tyres/thumbnails/wet-grip.webp",
    diameter: TYRE_DIAMETER,
    width: TYRE_WIDTH,
    triangles: 35000,
    pricePerTyre: 8500,
  },
  {
    id: "eco-drive",
    name: "Eco Drive",
    description: "Longitudinal rib-inspired tread design",
    modelPath: "/assets/tyres/v4/eco-drive.glb",
    thumbnailPath: "/assets/tyres/thumbnails/eco-drive.webp",
    diameter: TYRE_DIAMETER,
    width: TYRE_WIDTH,
    triangles: 35000,
    pricePerTyre: 7500,
  },
];

export function getTyre(id: string): Tyre {
  return (
    TYRE_CATALOGUE.find((tyre) => tyre.id === id) ??
    TYRE_CATALOGUE[0]
  );
}

export function getTyreSetPrice(id: string): number {
  return getTyre(id).pricePerTyre * 4;
}
