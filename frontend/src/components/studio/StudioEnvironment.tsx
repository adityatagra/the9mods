
"use client";

import {
  Environment,
  Lightformer,
  ContactShadows,
} from "@react-three/drei";

import PremiumShowroom from "./PremiumShowroom";
import ReflectivePlatform from "./ReflectivePlatform";

import {
  GRAPHICS_PRESETS,
  type GraphicsQuality,
} from "@/data/graphicsPresets";

interface StudioEnvironmentProps {
  quality: GraphicsQuality;
}

export default function StudioEnvironment({
  quality,
}: StudioEnvironmentProps) {

  const preset = GRAPHICS_PRESETS[quality];

  return (
    <>

      {/* SHOWROOM */}

      <color attach="background" args={["#101014"]} />

      <PremiumShowroom />

      <ReflectivePlatform quality={quality} />

      {/* AMBIENT LIGHTING */}

      <ambientLight intensity={0.45} />

      <hemisphereLight
        args={["#e5eaff", "#34343c", 0.65]}
      />

      {/* MAIN VEHICLE LIGHT */}

      <directionalLight
        key={`main-light-${quality}`}
        position={[3, 6, -4]}
        intensity={2.2}
        color="#fff7ef"
        castShadow
        shadow-mapSize-width={preset.shadowResolution}
        shadow-mapSize-height={preset.shadowResolution}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-camera-near={0.5}
        shadow-camera-far={20}
        shadow-normalBias={0.025}
        shadow-bias={-0.0001}
        shadow-radius={4}
      />

      {/* FILL LIGHTS */}

      <directionalLight
        position={[-5, 3, -1]}
        intensity={1.1}
        color="#e2eaff"
      />

      <directionalLight
        position={[5, 3, 2]}
        intensity={0.85}
        color="#ffffff"
      />

      <directionalLight
        position={[0, 4, 5]}
        intensity={1.3}
        color="#f1f5ff"
      />

      {/* RED ACCENT LIGHTING */}

      <pointLight
        position={[-4, 0.5, 0]}
        intensity={5}
        distance={5}
        decay={2}
        color="#ff1738"
      />

      <pointLight
        position={[4, 0.5, 0]}
        intensity={5}
        distance={5}
        decay={2}
        color="#ff1738"
      />

      {/* PRODUCT GALLERY LIGHTING */}

      {Array.from({ length: 8 }, (_, index) => {

        const angle = (index / 8) * Math.PI * 2;

        return (
          <pointLight
            key={index}
            position={[
              Math.sin(angle) * 5,
              2.8,
              Math.cos(angle) * 5,
            ]}
            intensity={8}
            distance={4}
            decay={2}
            color="#f5f7ff"
          />
        );
      })}

      {/* AUTOMOTIVE REFLECTION ENVIRONMENT */}

      <Environment
        key={`environment-${preset.environmentResolution}`}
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
          scale={[8, 4, 1]}
        />

        {[-2, -1, 0, 1, 2].map((x) => (
          <Lightformer
            key={x}
            form="rect"
            intensity={2.5}
            color="#ffffff"
            position={[x, 4.5, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[0.18, 7, 1]}
          />
        ))}

        <Lightformer
          form="rect"
          intensity={2}
          color="#eaf0ff"
          position={[-5, 2.5, 0]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[7, 2.5, 1]}
        />

        <Lightformer
          form="rect"
          intensity={2.5}
          color="#ffffff"
          position={[5, 2.5, 0]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[7, 2.5, 1]}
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

        <Lightformer
          form="rect"
          intensity={0.8}
          color="#ff183c"
          position={[0, 0.4, -6]}
          rotation={[0, Math.PI, 0]}
          scale={[10, 0.15, 1]}
        />

      </Environment>

      {/* ADAPTIVE CONTACT SHADOWS */}

      <ContactShadows
        key={`contact-${quality}`}
        position={[0, 0.008, 0]}
        opacity={0.55}
        scale={6.5}
        blur={2.8}
        far={2.5}
        resolution={preset.contactShadowResolution}
        frames={1}
        color="#000000"
      />

    </>
  );
}
