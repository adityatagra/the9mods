
"use client";

import { MeshReflectorMaterial } from "@react-three/drei";

import {
  GRAPHICS_PRESETS,
  type GraphicsQuality,
} from "@/data/graphicsPresets";

interface ReflectivePlatformProps {
  quality: GraphicsQuality;
}

export default function ReflectivePlatform({
  quality,
}: ReflectivePlatformProps) {

  const preset = GRAPHICS_PRESETS[quality];

  if (!preset.reflections) return null;

  return (
    <mesh
      position={[0, 0.001, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
      receiveShadow
    >

      <circleGeometry args={[3.42, 128]} />

      <MeshReflectorMaterial
        key={quality}
        color="#62666f"
        metalness={0.35}
        roughness={0.3}
        envMapIntensity={0.65}
        resolution={preset.reflectionResolution}
        mirror={0.15}
        mixStrength={0.65}
        mixBlur={1}
        blur={preset.reflectionBlur}
        depthScale={0.5}
        minDepthThreshold={0.4}
        maxDepthThreshold={1.4}
        depthToBlurRatioBias={0.25}
        reflectorOffset={0.005}
      />

    </mesh>
  );
}
