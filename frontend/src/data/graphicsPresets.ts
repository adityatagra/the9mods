
export type GraphicsQuality =
  | "performance"
  | "balanced"
  | "ultra";

export interface GraphicsPreset {

  name: string;

  description: string;

  dpr: [number, number];

  reflections: boolean;

  reflectionResolution: number;

  reflectionBlur: [number, number];

  shadowResolution: number;

  contactShadowResolution: number;

  environmentResolution: number;

  ambientOcclusion: boolean;

  bloom: boolean;

  bloomIntensity: number;

}

export const GRAPHICS_PRESETS: Record<
  GraphicsQuality,
  GraphicsPreset
> = {

  // ==========================================
  // PERFORMANCE MODE
  // ==========================================

  performance: {

    name: "Performance",

    description: "Optimized for mobile and low-end devices",

    dpr: [1, 1],

    reflections: false,

    reflectionResolution: 0,

    reflectionBlur: [0, 0],

    shadowResolution: 512,

    contactShadowResolution: 128,

    environmentResolution: 128,

    ambientOcclusion: false,

    bloom: false,

    bloomIntensity: 0,

  },

  // ==========================================
  // BALANCED MODE
  // ==========================================

  balanced: {

    name: "Balanced",

    description: "Balanced visual quality and performance",

    dpr: [1, 1.25],

    reflections: true,

    reflectionResolution: 256,

    reflectionBlur: [150, 50],

    shadowResolution: 1024,

    contactShadowResolution: 256,

    environmentResolution: 256,

    ambientOcclusion: true,

    bloom: true,

    bloomIntensity: 0.22,

  },

  // ==========================================
  // ULTRA MODE
  // ==========================================

  ultra: {

    name: "Ultra",

    description: "Premium automotive visualization",

    dpr: [1, 1.5],

    reflections: true,

    reflectionResolution: 512,

    reflectionBlur: [300, 100],

    shadowResolution: 2048,

    contactShadowResolution: 512,

    environmentResolution: 256,

    ambientOcclusion: true,

    bloom: true,

    bloomIntensity: 0.28,

  },

};

// ==========================================
// DEFAULT GRAPHICS QUALITY
// ==========================================

export const DEFAULT_GRAPHICS_QUALITY:
  GraphicsQuality = "balanced";

// ==========================================
// GRAPHICS PRESET LOOKUP
// ==========================================

export function getGraphicsPreset(
  quality: GraphicsQuality
): GraphicsPreset {

  return GRAPHICS_PRESETS[quality];

}
