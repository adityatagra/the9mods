"use client";
import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  RotateCcw,
  Box,
  Mouse,
} from "lucide-react";
import VehicleCanvas from "@/components/studio/VehicleCanvas";
import PaintLab from "@/components/studio/PaintLab";
import GraphicsSettings from "@/components/studio/GraphicsSettings";
import CameraSettings from "@/components/studio/CameraSettings";
import {
  DEFAULT_CAMERA_PRESET,
  type CameraPresetId,
} from "@/data/cameraPresets";
import useGraphicsQuality from "@/hooks/useGraphicsQuality";
import {
  getStudioVehicle,
  type StudioVehicle,
} from "@/data/studioVehicles";
import {
  PAINT_COLORS,
  type PaintColor,
  type PaintFinish,
} from "@/data/paintOptions";
interface ExteriorStudioProps {
  vehicle: StudioVehicle;
  year: string;
  variant: string;
}
function ExteriorStudio({
  vehicle,
  year,
  variant,
}: ExteriorStudioProps) {
  const router = useRouter();
  const { quality, setQuality, initialized } =
    useGraphicsQuality();
  const defaultColor: PaintColor = {
    name:
      PAINT_COLORS.find(
        (option) =>
          option.hex.toLowerCase() ===
          vehicle.defaultColor.toLowerCase()
      )?.name || "Factory Colour",
    hex: vehicle.defaultColor,
  };
  const defaultFinish: PaintFinish = {
    name: "Metallic",
    metallic: vehicle.defaultMetallic,
    roughness: vehicle.defaultRoughness,
    clearcoat: vehicle.defaultClearcoat,
  };
  const [color, setColor] =
    useState<PaintColor>(defaultColor);
  const [finish, setFinish] =
    useState<PaintFinish>(defaultFinish);
  const [autoRotate, setAutoRotate] = useState(false);
  const [cameraPreset, setCameraPreset] =
    useState<CameraPresetId>(DEFAULT_CAMERA_PRESET);
  const [cameraTransitionVersion, setCameraTransitionVersion] = useState(0);

  const selectCamera = (preset: CameraPresetId) => {
    setAutoRotate(false);
    setCameraPreset(preset);
    setCameraTransitionVersion((previous) => previous + 1);
  };
  const [resetVersion, setResetVersion] = useState(0);
  const vehicleName =
    `${vehicle.manufacturer} ${vehicle.model} ${variant}`;
  const resetCustomization = () => {
    setColor(defaultColor);
    setFinish(defaultFinish);
    selectCamera(DEFAULT_CAMERA_PRESET);
    setResetVersion((previous) => previous + 1);
  };
  return (
    <main className="min-h-screen bg-[#080809] text-white">
      {/* HEADER */}
      <header className="flex items-center justify-between border-b border-white/10 px-6 py-5">
        <button
          onClick={() =>
            router.push("/vehicles?mode=exterior")
          }
          className="flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-white"
        >
          <ArrowLeft size={18} />
          Vehicle Selection
        </button>
        <div className="hidden text-center md:block">
          <p className="text-xs tracking-[0.3em] text-red-500">
            CUSTOMIZATION STUDIO
          </p>
          <h1 className="mt-1 text-lg font-semibold">
            {vehicleName.toUpperCase()}
          </h1>
        </div>
        <button
          onClick={resetCustomization}
          className="flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
        >
          <RotateCcw size={16} />
          Reset
        </button>
      </header>
      {/* MAIN WORKSPACE */}
      <div className="grid min-h-[calc(100vh-90px)] lg:grid-cols-[minmax(0,1fr)_380px]">
        {/* 3D VIEWPORT */}
        <section className="relative h-[60vh] min-w-0 overflow-hidden lg:sticky lg:top-0 lg:h-[calc(100vh-90px)]">
          {initialized ? (
            <VehicleCanvas
              modelPath={vehicle.modelPath}
              paintMaterialNames={vehicle.paintMaterials}
              color={color.hex}
              metallic={finish.metallic}
              roughness={finish.roughness}
              clearcoat={finish.clearcoat}
              autoRotate={autoRotate}
              quality={quality}
              cameraPreset={cameraPreset}
              cameraTransitionVersion={cameraTransitionVersion}
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-[#101014]">
              <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/10 border-t-red-600" />
            </div>
          )}
          {/* VEHICLE INFORMATION */}
          <div className="pointer-events-none absolute left-6 top-6">
            <p className="text-xs tracking-[0.3em] text-red-500">
              LIVE 3D EXPERIENCE
            </p>
            <h2 className="mt-2 text-2xl font-semibold">
              {vehicle.model.toUpperCase()}{" "}
              {variant.toUpperCase()}
            </h2>
            <p className="mt-1 text-sm text-white/40">
              {year} · Exterior Studio
            </p>
            <div className="mt-3 inline-flex rounded-md border border-white/10 bg-black/40 px-3 py-1">
              <span className="text-[9px] uppercase tracking-widest text-white/50">
                {quality} QUALITY
              </span>
            </div>
          </div>
          {/* LIVE PAINT INFORMATION */}
          <div className="pointer-events-none absolute right-6 top-6 hidden rounded-xl border border-white/10 bg-black/50 p-4 backdrop-blur-xl sm:block">
            <div className="flex items-center gap-3">
              <div
                className="h-9 w-9 rounded-full border border-white/20"
                style={{ backgroundColor: color.hex }}
              />
              <div>
                <p className="text-xs font-medium">
                  {color.name}
                </p>
                <p className="mt-1 text-[10px] text-white/40">
                  {finish.name}
                </p>
              </div>
            </div>
          </div>
          {/* VIEWPORT CONTROLS */}
          <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-4 whitespace-nowrap rounded-xl border border-white/10 bg-black/60 px-5 py-3 backdrop-blur-xl">
            <button
              onClick={() =>
                setAutoRotate((previous) => !previous)
              }
              disabled={cameraPreset === "wheel"}
              aria-pressed={autoRotate}
              className={`flex items-center gap-2 text-xs transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${
                autoRotate
                  ? "text-red-500"
                  : "text-white/60"
              }`}
            >
              <RotateCcw size={16} />
              Auto Rotate
            </button>
            <div className="h-5 w-px bg-white/10" />
            <div className="flex items-center gap-2 text-xs text-white/50">
              <Mouse size={16} />
              Drag to rotate
            </div>
          </div>
        </section>
        {/* CUSTOMIZATION PANEL */}
        <aside className="overflow-y-auto border-l border-white/10 bg-[#101012] p-6 lg:max-h-[calc(100vh-90px)]">
          <div className="mb-8">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
              <p className="text-xs tracking-[0.25em] text-red-500">
                ADVANCED PAINT LAB
              </p>
            </div>
            <h2 className="mt-3 text-2xl font-semibold">
              Make it yours.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/40">
              Explore unlimited custom colours,
              premium finishes and advanced
              material settings.
            </p>
          </div>
          {/* CINEMATIC CAMERA SETTINGS */}
          <CameraSettings
            activePreset={cameraPreset}
            onChange={selectCamera}
          />
          {/* GRAPHICS SETTINGS */}
          <GraphicsSettings
            quality={quality}
            onChange={setQuality}
          />
          {/* ADVANCED PAINT LAB */}
          <PaintLab
            key={resetVersion}
            color={color}
            finish={finish}
            onColorChange={setColor}
            onFinishChange={setFinish}
          />
          {/* UPCOMING CUSTOMIZATION */}
          <section className="py-8">
            <div className="mb-5 flex items-center gap-3">
              <Box size={18} className="text-red-500" />
              <h3 className="font-medium">
                More Customization
              </h3>
            </div>
            {[
              "Alloy Wheels",
              "Body Kits",
              "Spoilers",
              "Window Tint",
              "Brake Calipers",
              "Suspension",
            ].map((item) => (
              <div
                key={item}
                className="mb-3 flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] p-4"
              >
                <span className="text-sm text-white/40">
                  {item}
                </span>
                <span className="text-[10px] text-white/30">
                  COMING SOON
                </span>
              </div>
            ))}
          </section>
          {/* BUILD SUMMARY */}
          <section className="rounded-xl border border-red-500/20 bg-red-500/5 p-5">
            <p className="text-xs tracking-widest text-red-500">
              YOUR BUILD
            </p>
            <h3 className="mt-3 text-sm font-semibold">
              {year} {vehicleName}
            </h3>
            <div
              className="mt-5 h-20 rounded-xl border border-white/10"
              style={{
                backgroundColor: color.hex,
                backgroundImage:
                  "linear-gradient(145deg, rgba(255,255,255,0.25), transparent 45%, rgba(0,0,0,0.35))",
              }}
            />
            <div className="mt-5 space-y-4">
              {[
                {
                  label: "Body Colour",
                  value: color.name,
                },
                {
                  label: "HEX Code",
                  value: color.hex.toUpperCase(),
                },
                {
                  label: "Paint Finish",
                  value: finish.name,
                },
                {
                  label: "Metallic",
                  value: `${Math.round(finish.metallic * 100)}%`,
                },
                {
                  label: "Roughness",
                  value: `${Math.round(finish.roughness * 100)}%`,
                },
                {
                  label: "Clear Coat",
                  value: `${Math.round(finish.clearcoat * 100)}%`,
                },
                {
                  label: "Manufacturing Year",
                  value: year,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-3"
                >
                  <span className="text-xs text-white/40">
                    {item.label}
                  </span>
                  <span className="text-right text-xs font-medium">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-6 border-t border-white/10 pt-5">
              <button
                onClick={resetCustomization}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 py-3 text-xs text-white/60 transition-colors hover:border-red-500 hover:text-white"
              >
                <RotateCcw size={14} />
                Restore Default Settings
              </button>
            </div>
          </section>
          <p className="mt-8 text-center text-[9px] tracking-[0.25em] text-white/20">
            ENGINEERED FOR INDIVIDUALITY
          </p>
        </aside>
      </div>
    </main>
  );
}
// DYNAMIC VEHICLE CONTROLLER
function StudioController() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const vehicleId = searchParams.get("vehicle") || "";
  const year = searchParams.get("year") || "";
  const variant = searchParams.get("variant") || "";
  const vehicle = getStudioVehicle(
    vehicleId,
    year,
    variant,
    "exterior"
  );
  if (!vehicle) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#080809] px-6 text-center text-white">
        <Box
          size={64}
          strokeWidth={1}
          className="mb-8 text-red-600"
        />
        <p className="text-xs tracking-[0.3em] text-red-500">
          the9mods
        </p>
        <h1 className="mt-4 text-3xl font-semibold">
          Vehicle Not Available
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-white/40">
          This vehicle configuration is not currently
          supported by our interactive exterior studio.
          Please select an available vehicle.
        </p>
        <button
          onClick={() =>
            router.push("/vehicles?mode=exterior")
          }
          className="mt-8 flex items-center gap-3 rounded-lg bg-red-600 px-8 py-4 text-xs font-semibold tracking-widest transition-colors hover:bg-red-500"
        >
          <ArrowLeft size={16} />
          SELECT VEHICLE
        </button>
      </main>
    );
  }
  return (
    <ExteriorStudio
      key={`${vehicleId}-${year}-${variant}`}
      vehicle={vehicle}
      year={year}
      variant={variant}
    />
  );
}
export default function ExteriorStudioPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#080809] text-white">
          <div className="mb-5 h-10 w-10 animate-spin rounded-full border-2 border-white/10 border-t-red-600" />
          <p className="text-xs tracking-[0.3em] text-white/50">
            INITIALIZING STUDIO
          </p>
        </div>
      }
    >
      <StudioController />
    </Suspense>
  );
}
