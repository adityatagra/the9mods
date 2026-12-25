
"use client";

import { useState } from "react";

import {
  Palette,
  Layers3,
  Check,
  SlidersHorizontal,
} from "lucide-react";

import {
  PAINT_COLORS,
  PAINT_FINISHES,
  isValidHex,
  type PaintColor,
  type PaintFinish,
} from "@/data/paintOptions";

interface PaintLabProps {
  color: PaintColor;
  finish: PaintFinish;
  onColorChange: (color: PaintColor) => void;
  onFinishChange: (finish: PaintFinish) => void;
}

export default function PaintLab({
  color,
  finish,
  onColorChange,
  onFinishChange,
}: PaintLabProps) {
  const [hexInput, setHexInput] = useState(color.hex);
  const [editingHex, setEditingHex] = useState(false);

  const selectColor = (option: PaintColor) => {
    onColorChange(option);
    setHexInput(option.hex);
  };

  const updateCustomColor = (hex: string) => {
    setHexInput(hex);

    if (isValidHex(hex)) {
      onColorChange({
        name: "Custom Colour",
        hex,
      });
    }
  };

  const updateFinish = (
    property: "metallic" | "roughness" | "clearcoat",
    value: number
  ) => {
    onFinishChange({
      ...finish,
      name: "Custom",
      [property]: value,
    });
  };

  const sliders = [
    {
      label: "Metallic",
      property: "metallic" as const,
      description: "Metal-like reflections",
    },
    {
      label: "Roughness",
      property: "roughness" as const,
      description: "Surface smoothness",
    },
    {
      label: "Clear Coat",
      property: "clearcoat" as const,
      description: "Glossy protective layer",
    },
  ];

  return (
    <div className="space-y-8">

      {/* PAINT COLOURS */}

      <section className="border-b border-white/10 pb-8">

        <div className="mb-5 flex items-center gap-3">
          <Palette size={18} className="text-red-500" />
          <h3 className="font-medium">Body Paint</h3>
        </div>

        <div className="grid grid-cols-4 gap-4">

          {PAINT_COLORS.map((option) => (
            <button
              key={option.hex}
              title={option.name}
              aria-label={option.name}
              aria-pressed={
                color.hex.toLowerCase() ===
                option.hex.toLowerCase()
              }
              onClick={() => selectColor(option)}
              style={{ backgroundColor: option.hex }}
              className={`flex aspect-square items-center justify-center rounded-full border-2 transition-transform hover:scale-110 ${
                color.hex.toLowerCase() ===
                option.hex.toLowerCase()
                  ? "border-red-500 ring-2 ring-red-500/30"
                  : "border-white/10"
              }`}
            >
              {color.hex.toLowerCase() ===
                option.hex.toLowerCase() && (
                <Check
                  size={18}
                  className="text-white drop-shadow-md"
                />
              )}
            </button>
          ))}

        </div>

        {/* CUSTOM COLOUR PICKER */}

        <div className="mt-6">

          <p className="mb-3 text-xs text-white/50">
            Custom Colour
          </p>

          <div className="flex items-center gap-3">

            <input
              type="color"
              aria-label="Custom paint colour"
              value={color.hex}
              onChange={(event) =>
                updateCustomColor(event.target.value)
              }
              className="h-12 w-14 cursor-pointer rounded-lg border border-white/10 bg-transparent p-1"
            />

            <input
              type="text"
              aria-label="HEX paint colour"
              value={editingHex ? hexInput : color.hex}
              onFocus={() => {
                setHexInput(color.hex);
                setEditingHex(true);
              }}
              onBlur={() => setEditingHex(false)}
              onChange={(event) =>
                updateCustomColor(event.target.value)
              }
              maxLength={7}
              placeholder="#FFFFFF"
              className="min-w-0 flex-1 rounded-lg border border-white/10 bg-[#171719] px-4 py-3 text-sm uppercase outline-none focus:border-red-500"
            />

          </div>

          {editingHex && !isValidHex(hexInput) && (
            <p className="mt-2 text-xs text-red-400">
              Enter a valid HEX colour, e.g. #174B9C.
            </p>
          )}

        </div>

        {/* SELECTED COLOUR */}

        <div className="mt-5 flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-3">

          <div
            className="h-10 w-10 shrink-0 rounded-lg border border-white/10"
            style={{ backgroundColor: color.hex }}
          />

          <div>
            <p className="text-xs text-white/40">
              Selected colour
            </p>

            <p className="mt-1 text-sm font-medium">
              {color.name}
            </p>
          </div>

        </div>

      </section>

      {/* PAINT FINISHES */}

      <section className="border-b border-white/10 pb-8">

        <div className="mb-5 flex items-center gap-3">
          <Layers3 size={18} className="text-red-500" />
          <h3 className="font-medium">Paint Finish</h3>
        </div>

        <div className="grid grid-cols-2 gap-3">

          {PAINT_FINISHES.map((option) => (
            <button
              key={option.name}
              onClick={() => onFinishChange(option)}
              aria-pressed={finish.name === option.name}
              className={`rounded-lg border px-3 py-4 text-xs transition-colors ${
                finish.name === option.name
                  ? "border-red-500 bg-red-500/10"
                  : "border-white/10 bg-white/5 hover:border-white/30"
              }`}
            >
              {option.name}
            </button>
          ))}

        </div>

      </section>

      {/* ADVANCED MATERIAL SETTINGS */}

      <section className="border-b border-white/10 pb-8">

        <div className="mb-6 flex items-center gap-3">

          <SlidersHorizontal
            size={18}
            className="text-red-500"
          />

          <h3 className="font-medium">
            Advanced Paint Settings
          </h3>

        </div>

        <div className="space-y-7">

          {sliders.map((slider) => (
            <div key={slider.property}>

              <div className="flex items-center justify-between">

                <label
                  htmlFor={slider.property}
                  className="text-sm"
                >
                  {slider.label}
                </label>

                <span className="text-xs text-red-400">
                  {Math.round(
                    finish[slider.property] * 100
                  )}%
                </span>

              </div>

              <input
                id={slider.property}
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={finish[slider.property]}
                onChange={(event) =>
                  updateFinish(
                    slider.property,
                    Number(event.target.value)
                  )
                }
                className="mt-4 w-full cursor-pointer accent-red-600"
              />

              <p className="mt-2 text-[11px] text-white/35">
                {slider.description}
              </p>

            </div>
          ))}

        </div>

      </section>

    </div>
  );
}
