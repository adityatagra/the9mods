"use client";
import {
  Environment,
  Lightformer,
  ContactShadows,
} from "@react-three/drei";
import {
  GRAPHICS_PRESETS,
  type GraphicsQuality,
} from "@/data/graphicsPresets";
interface Props {
  quality: GraphicsQuality;
}
export default function MinimalStudioEnvironment({
  quality,
}: Props) {
  const preset = GRAPHICS_PRESETS[quality];
  return (
    <>
      <ambientLight intensity={0.65} />
      <hemisphereLight
        args={["#ffffff", "#b0b0b0", 0.8]}
      />
      <directionalLight
        position={[3, 6, -4]}
        intensity={2.2}
        color="#ffffff"
      />
      <directionalLight
        position={[-5, 3, 2]}
        intensity={1.2}
        color="#ffffff"
      />
      <Environment
        key={`minimal-${quality}`}
        resolution={preset.environmentResolution}
        frames={1}
        background={false}
      >
        <Lightformer
          form="rect"
          intensity={3.5}
          color="#ffffff"
          position={[0, 5, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[8, 5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.5}
          color="#ffffff"
          position={[5, 2.5, 0]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[7, 3, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2}
          color="#ffffff"
          position={[-5, 2.5, 0]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[7, 3, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2}
          color="#ffffff"
          position={[0, 3, -5]}
          rotation={[0, Math.PI, 0]}
          scale={[5, 3, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#ffffff"
          position={[0, 3, 5]}
          scale={[5, 3, 1]}
        />
      </Environment>
      <ContactShadows
        position={[0, 0.008, 0]}
        opacity={0.32}
        scale={7}
        blur={4.5}
        far={2.5}
        resolution={preset.contactShadowResolution}
        frames={Infinity}
        color="#303030"
      />
    </>
  );
}
