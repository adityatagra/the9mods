
"use client";

import {
  EffectComposer,
  Bloom,
  SMAA,
  N8AO,
  BrightnessContrast,
  HueSaturation,
  Vignette,
} from "@react-three/postprocessing";

import { BlendFunction } from "postprocessing";

import {
  GRAPHICS_PRESETS,
  type GraphicsQuality,
} from "@/data/graphicsPresets";

interface StudioEffectsProps {
  quality: GraphicsQuality;
}

export default function StudioEffects({
  quality,
}: StudioEffectsProps) {

  const preset = GRAPHICS_PRESETS[quality];

  if (quality === "performance") {
    return (
      <EffectComposer multisampling={0}>
        <SMAA />
      </EffectComposer>
    );
  }

  return (
    <EffectComposer multisampling={0}>

      <N8AO
        aoRadius={0.35}
        intensity={1.2}
        distanceFalloff={0.5}
        quality={
          quality === "ultra" ? "medium" : "low"
        }
        halfRes
        color="#000000"
      />

      <Bloom
        intensity={preset.bloomIntensity}
        luminanceThreshold={1.2}
        luminanceSmoothing={0.4}
        mipmapBlur
      />

      <BrightnessContrast
        brightness={0.015}
        contrast={0.06}
      />

      <HueSaturation
        hue={0}
        saturation={0.025}
      />

      <Vignette
        offset={0.35}
        darkness={0.18}
        blendFunction={BlendFunction.NORMAL}
      />

      <SMAA />

    </EffectComposer>
  );
}
