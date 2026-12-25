"use client";
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useProgress } from "@react-three/drei";
import * as THREE from "three";
import VehicleModel from "./VehicleModel";
import MinimalStudioEnvironment from "./MinimalStudioEnvironment";
import CameraController from "./CameraController";

import {
  GRAPHICS_PRESETS,
  type GraphicsQuality,
} from "@/data/graphicsPresets";
import {
  DEFAULT_CAMERA_PRESET,
  type CameraPresetId,
} from "@/data/cameraPresets";
interface VehicleCanvasProps {
  modelPath: string;
  backgroundTitle?: string;
  paintMaterialNames: string[];
  color: string;
  metallic: number;
  roughness: number;
  clearcoat: number;
  alloyId?: string;
  tyreId?: string;
  alloyColor?: string;
  alloyMetallic?: number;
  alloyRoughness?: number;
  quality: GraphicsQuality;
  autoRotate: boolean;
  cameraPreset?: CameraPresetId;
  cameraTransitionVersion?: number;
}
function LoadingOverlay() {
  const { active, progress } = useProgress();
  if (!active) return null;
  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#101012]">
      <p className="text-[10px] font-semibold tracking-[0.35em] text-neutral-100">
        the9mods
      </p>
      <div className="mt-8 h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full bg-red-600 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-4 text-xs text-neutral-300">
        Preparing your vehicle
      </p>
      <p className="mt-2 text-[10px] text-neutral-400">
        {Math.round(progress)}%
      </p>
    </div>
  );
}
export default function VehicleCanvas({
  modelPath,
  backgroundTitle,
  paintMaterialNames,
  color,
  metallic,
  roughness,
  clearcoat,
  alloyId = "factory",
  tyreId = "factory",
  alloyColor = "#b8b8b8",
  alloyMetallic = 0.85,
  alloyRoughness = 0.25,
  quality,
  autoRotate,
  cameraPreset = DEFAULT_CAMERA_PRESET,
  cameraTransitionVersion = 0,
}: VehicleCanvasProps) {
  const preset = GRAPHICS_PRESETS[quality];
  const isWheelView = cameraPreset === "wheel";
  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 50% 48%, #39393d 0%, #202023 43%, #100d10 75%, #080808 100%)",
      }}
    >
      {backgroundTitle && !isWheelView && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[12%] select-none text-center font-serif italic leading-none text-[#515155]" style={{ fontSize: "clamp(48px, min(13vw, 25vh), 210px)", letterSpacing: "-0.055em" }}>
          {backgroundTitle}
        </div>
      )}
      <Canvas
        style={{ position: "relative", background: "transparent" }}
        shadows="percentage"
        dpr={preset.dpr}
        camera={{
          position: [5.5, 1.25, 0],
          fov: 30,
          near: 0.05,
          far: 60,
        }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1,
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <Suspense fallback={null}>
          <MinimalStudioEnvironment quality={quality} />
          <VehicleModel
            key={modelPath}
            modelPath={modelPath}
            paintMaterialNames={paintMaterialNames}
            color={color}
            metallic={metallic}
            roughness={roughness}
            clearcoat={clearcoat}
            alloyId={alloyId}
            tyreId={tyreId}
            alloyColor={alloyColor}
            alloyMetallic={alloyMetallic}
            alloyRoughness={alloyRoughness}
          />
        </Suspense>
        <OrbitControls
          makeDefault
          enableDamping
          dampingFactor={0.075}
          enablePan={false}
          enableZoom
          enableRotate
          minDistance={isWheelView ? 1.8 : 3.5}
          maxDistance={7.8}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2.01}
          target={[0, 1, 0]}
          rotateSpeed={0.6}
          zoomSpeed={0.7}
          autoRotate={autoRotate && !isWheelView}
          autoRotateSpeed={0.7}
        />
        <CameraController
          presetId={cameraPreset}
          transitionVersion={cameraTransitionVersion}
        />
      </Canvas>
      <LoadingOverlay />
    </div>
  );
}
