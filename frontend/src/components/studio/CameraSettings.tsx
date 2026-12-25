
"use client";

import {
  Camera,
  CarFront,
  Car,
  CircleDot,
  ArrowUpRight,
  Film,
  Maximize,
  RotateCcw,
  Check,
} from "lucide-react";

import {
  CAMERA_PRESET_LIST,
  DEFAULT_CAMERA_PRESET,
  type CameraPresetId,
} from "@/data/cameraPresets";

interface CameraSettingsProps {
  activePreset: CameraPresetId;
  onChange: (preset: CameraPresetId) => void;
}

const ICONS = {
  front: CarFront,
  "front-three-quarter": CarFront,
  side: Car,
  "rear-three-quarter": Car,
  rear: Car,
  wheel: CircleDot,
  elevated: ArrowUpRight,
  cinematic: Film,
  showroom: Maximize,
};

export default function CameraSettings({
  activePreset,
  onChange,
}: CameraSettingsProps) {
  return (
    <section className="mb-8 rounded-xl border border-white/10 bg-white/[0.02] p-4">

      {/* HEADER */}

      <div className="mb-5 flex items-center justify-between">

        <div className="flex items-center gap-3">
          <Camera
            size={18}
            className="text-red-500"
          />

          <h3 className="text-sm font-semibold">
            Camera Views
          </h3>
        </div>

        <span className="text-[10px] text-white/30">
          9 PRESETS
        </span>

      </div>

      {/* CAMERA PRESETS */}

      <div className="grid grid-cols-3 gap-2">

        {CAMERA_PRESET_LIST.map((preset) => {
          const Icon = ICONS[preset.id];

          const selected =
            activePreset === preset.id;

          return (
            <button
              key={preset.id}
              type="button"
              title={preset.description}
              aria-pressed={selected}
              onClick={() => onChange(preset.id)}
              className={`relative flex flex-col items-center gap-3 rounded-lg border px-1 py-4 transition-all ${
                selected
                  ? "border-red-500 bg-red-500/10 text-red-400"
                  : "border-white/10 bg-black/20 text-white/50 hover:border-white/30 hover:text-white"
              }`}
            >

              {selected && (
                <Check
                  size={10}
                  className="absolute right-1.5 top-1.5"
                />
              )}

              <Icon size={22} />

              <span className="text-[10px] font-medium">
                {preset.name}
              </span>

            </button>
          );
        })}

      </div>

      {/* RESET CAMERA */}

      <button
        type="button"
        onClick={() =>
          onChange(DEFAULT_CAMERA_PRESET)
        }
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 py-3 text-xs text-white/50 transition-colors hover:border-red-500 hover:text-white"
      >
        <RotateCcw size={14} />

        Reset Camera
      </button>

      <p className="mt-4 text-[10px] leading-relaxed text-white/30">
        Select a cinematic angle or manually
        drag the vehicle to explore your build.
      </p>

    </section>
  );
}
