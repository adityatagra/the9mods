
"use client";

import {
  Settings2,
  Zap,
  Gauge,
  Sparkles,
  Check,
} from "lucide-react";

import {
  GRAPHICS_PRESETS,
  type GraphicsQuality,
} from "@/data/graphicsPresets";

interface GraphicsSettingsProps {
  quality: GraphicsQuality;
  onChange: (quality: GraphicsQuality) => void;
}

const OPTIONS = [
  { id: "performance", icon: Zap },
  { id: "balanced", icon: Gauge },
  { id: "ultra", icon: Sparkles },
] as const;

export default function GraphicsSettings({
  quality,
  onChange,
}: GraphicsSettingsProps) {
  const preset = GRAPHICS_PRESETS[quality];

  return (
    <section className="mb-8 rounded-xl border border-white/10 bg-white/[0.02] p-4">

      <div className="mb-4 flex items-center gap-3">
        <Settings2 size={18} className="text-red-500" />
        <h3 className="text-sm font-semibold">
          Graphics Quality
        </h3>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {OPTIONS.map(({ id, icon: Icon }) => {
          const selected = quality === id;

          return (
            <button
              key={id}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(id)}
              className={`relative flex flex-col items-center gap-2 rounded-lg border px-1 py-4 transition-colors ${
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

              <Icon size={20} />

              <span className="text-[10px] font-medium">
                {GRAPHICS_PRESETS[id].name}
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-xs leading-relaxed text-white/40">
        {preset.description}
      </p>

      <div className="mt-4 space-y-3 border-t border-white/10 pt-4">
        {[
          {
            label: "Pixel Ratio",
            value: `${preset.dpr[1]}x`,
          },
          {
            label: "Dynamic Reflections",
            value: preset.reflections
              ? `${preset.reflectionResolution}px`
              : "Off",
          },
          {
            label: "Ambient Occlusion",
            value: preset.ambientOcclusion ? "On" : "Off",
          },
          {
            label: "Shadow Quality",
            value: `${preset.shadowResolution}px`,
          },
          {
            label: "Cinematic Bloom",
            value: preset.bloom ? "On" : "Off",
          },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="flex items-center justify-between"
          >
            <span className="text-[11px] text-white/40">
              {label}
            </span>

            <span className="text-[11px] font-medium">
              {value}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-4 text-[10px] text-white/30">
        Your graphics preference is saved automatically.
      </p>

    </section>
  );
}
