"use client";
import { useState } from "react";
import Image from "next/image";
import { CircleDot, RotateCcw, Check } from "lucide-react";
import {
  ALLOY_CATALOGUE,
  ALLOY_FINISHES,
  getAlloy,
  calculateAlloyPrice,
  formatAlloyPrice,
  getAlloySetPrice,
  ALLOY_PRICING_LABEL,
} from "@/data/alloyCatalogue";
export interface AlloyConfiguration {
  id: string;
  color: string;
  finish: string;
  metallic: number;
  roughness: number;
}
export const DEFAULT_ALLOY_CONFIGURATION: AlloyConfiguration = {
  id: "factory",
  color: "#b8b8b8",
  finish: "Metallic",
  metallic: 0.85,
  roughness: 0.25,
};
interface AlloyLabProps {
  configuration: AlloyConfiguration;
  onChange: (configuration: AlloyConfiguration) => void;
  onFocusWheel: () => void;
  includeInstallation: boolean;
  setIncludeInstallation: (value: boolean) => void;
}
const ALLOY_COLORS = [
  { name: "Silver", hex: "#bfc2c7" },
  { name: "Gloss Black", hex: "#151515" },
  { name: "Gunmetal", hex: "#555960" },
  { name: "Forged Gold", hex: "#b58b35" },
  { name: "Bronze", hex: "#93643d" },
  { name: "Pearl White", hex: "#eeeeee" },
  { name: "Racing Red", hex: "#ae182a" },
  { name: "Racing Blue", hex: "#254e8a" },
];
function AlloyThumbnail({ id, name, color }: { id: string; name: string; color: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-[radial-gradient(ellipse_at_center,#303034_0%,#151517_65%,transparent_100%)]">
      {!getAlloy(id).thumbnailPath || failed ? (
        <div className="absolute inset-0 flex items-center justify-center" style={{ color }}>
          <CircleDot size={48} strokeWidth={1.3} />
        </div>
      ) : (
        <Image
          src={getAlloy(id).thumbnailPath!}
          alt={`${name} in catalogue finish`}
          fill
          sizes="(max-width: 1024px) 45vw, 170px"
          className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
export default function AlloyLab({
  configuration,
  onChange,
  onFocusWheel,
  includeInstallation,
  setIncludeInstallation,
}: AlloyLabProps) {
  const [hexInput, setHexInput] = useState<string | null>(null);
  const estimate = calculateAlloyPrice(configuration.id, includeInstallation);
  const selectedAlloy = getAlloy(configuration.id);
  const isFactory = configuration.id === "factory";
  const selectAlloy = (id: string) => {
    const alloy = getAlloy(id);
    setHexInput(null);
    onChange({
      id: alloy.id,
      color: alloy.defaultColor,
      finish: "Metallic",
      metallic: 0.85,
      roughness: 0.25,
    });
    onFocusWheel();
  };
  const changeColor = (color: string) => {
    setHexInput(null);
    onChange({
      ...configuration,
      color,
    });
  };
  const resetAlloys = () => {
    setHexInput(null);
    setIncludeInstallation(true);
    onChange({ ...DEFAULT_ALLOY_CONFIGURATION });
  };
  return (
    <section className="border-t border-white/10 py-8">
      {/* SECTION HEADER */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-7 w-1 rounded-full bg-red-600" />
          <div>
            <p className="text-[9px] tracking-[0.2em] text-white/30">
              CUSTOMIZATION 02
            </p>
            <h3 className="mt-1 text-sm font-semibold">
              Premium Alloy Lab
            </h3>
          </div>
        </div>
        <button
          type="button"
          onClick={resetAlloys}
          className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-[10px] text-white/50 transition hover:border-red-500 hover:text-white"
        >
          <RotateCcw size={13} />
          Reset
        </button>
      </div>
      <p className="mb-5 text-xs leading-relaxed text-white/40">
        Transform your vehicle with our performance-inspired
        alloy collection.
      </p>
      {/* SELECTED ALLOY */}
      <div className="mb-5 rounded-2xl border border-red-500/20 bg-red-500/[0.04] p-5">
        <div className="flex items-center gap-4">
          <div className="w-24 shrink-0">
            <AlloyThumbnail key={selectedAlloy.id} id={selectedAlloy.id} name={selectedAlloy.name} color={selectedAlloy.defaultColor} />
          </div>
          <div>
            <p className="text-[9px] tracking-[0.2em] text-red-500">
              CURRENT SELECTION
            </p>
            <h4 className="mt-2 text-sm font-semibold">
              {selectedAlloy.name}
            </h4>
            <p className="mt-1 text-[10px] leading-relaxed text-white/40">
              {selectedAlloy.description}
            </p>
            {!isFactory && <p className="mt-2 text-[9px] text-white/40">Catalogue finish shown</p>}
          </div>
        </div>
        <button
          type="button"
          onClick={onFocusWheel}
          className="mt-4 w-full rounded-lg border border-white/10 py-2.5 text-[10px] uppercase tracking-widest text-white/60 hover:border-red-500 hover:text-white"
        >
          Inspect Wheels
        </button>
      </div>
      {/* ALLOY COLLECTION */}
      <p className="mb-3 text-[10px] tracking-[0.2em] text-white/50">
        ALLOY COLLECTION
      </p>
      <div className="grid grid-cols-2 gap-3">
        {ALLOY_CATALOGUE.map((alloy) => {
          const selected = configuration.id === alloy.id;
          return (
            <button
              key={alloy.id}
              type="button"
              aria-pressed={selected}
              onClick={() => selectAlloy(alloy.id)}
              className={`group relative flex min-w-0 flex-col items-center justify-center overflow-hidden rounded-xl border p-2.5 transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-500 ${
                selected
                  ? "border-red-500/60 bg-red-500/10"
                  : "border-white/10 bg-white/[0.02] hover:border-white/30"
              }`}
            >
              {selected && (
                <div className="absolute right-2 top-2 z-10 rounded-full bg-red-600 p-1">
                  <Check size={10} />
                </div>
              )}
              <AlloyThumbnail id={alloy.id} name={alloy.name} color={alloy.defaultColor} />
              <span className="mt-3 text-[11px] font-medium">
                {alloy.name}
              </span>
              <span className="mt-1 text-[9px] text-white/30">
                {alloy.id === "factory"
                  ? "Original"
                  : "Aftermarket"}
              </span>
              <span className="mt-2 text-sm font-semibold tabular-nums text-white">
                {alloy.id === "factory" ? "Included" : formatAlloyPrice(getAlloySetPrice(alloy.id))}
              </span>
              <span className="mt-1 text-[10px] text-white/50">
                {alloy.id === "factory" ? "No upgrade cost" : `${formatAlloyPrice(alloy.pricePerWheel)} / wheel · Set of 4`}
              </span>
            </button>
          );
        })}
      </div>
      {/* LIVE ALLOY ESTIMATE */}
      <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <p className="text-[10px] tracking-[0.2em] text-white/50">ALLOY BUILD ESTIMATE</p>
        <h4 className="mt-2 text-sm font-semibold">{estimate.alloyName}</h4>
        <dl className="mt-4 space-y-3 text-xs tabular-nums">
          <div className="flex justify-between gap-2"><dt className="text-white/60">Price per wheel</dt><dd>{formatAlloyPrice(estimate.pricePerWheel)}</dd></div>
          <div className="flex justify-between gap-2"><dt className="text-white/60">Upgrade quantity</dt><dd>{estimate.quantity}</dd></div>
          <div className="flex justify-between gap-2"><dt className="text-white/60">Alloy subtotal</dt><dd>{formatAlloyPrice(estimate.subtotal)}</dd></div>
        </dl>
        {!isFactory && (
          <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 p-3 text-xs">
            <input type="checkbox" checked={includeInstallation} onChange={(event) => setIncludeInstallation(event.target.checked)} className="mt-0.5 accent-red-600" />
            <span>Installation &amp; balancing<span className="mt-1 block text-[10px] text-white/50">{formatAlloyPrice(selectedAlloy.installationCost)} per set</span></span>
          </label>
        )}
        <div className="mt-4 flex justify-between gap-2 text-xs"><span className="text-white/60">Installation</span><span>{formatAlloyPrice(estimate.installationCost)}</span></div>
        <div className="mt-4 border-t border-white/10 pt-4" aria-live="polite">
          <p className="text-[10px] tracking-widest text-white/50">ESTIMATED ALLOY TOTAL</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-red-400">{formatAlloyPrice(estimate.total)}</p>
        </div>
        <p className="mt-3 text-[10px] leading-relaxed text-white/50">{ALLOY_PRICING_LABEL}. Taxes and tyres excluded. Colour and finish included in this estimate.</p>
      </div>
      {/* ALLOY MATERIAL CUSTOMIZATION */}
      {!isFactory && (
        <div className="mt-8 space-y-7">
          {/* PRESET COLOURS */}
          <div>
            <p className="mb-4 text-[10px] tracking-[0.2em] text-white/50">
              ALLOY COLOUR
            </p>
            <div className="grid grid-cols-4 gap-3">
              {ALLOY_COLORS.map((option) => (
                <button
                  key={option.hex}
                  type="button"
                  title={option.name}
                  aria-label={option.name}
                  aria-pressed={
                    configuration.color.toLowerCase() ===
                    option.hex.toLowerCase()
                  }
                  onClick={() => changeColor(option.hex)}
                  className={`mx-auto h-10 w-10 rounded-full border-2 transition-transform hover:scale-110 ${
                    configuration.color.toLowerCase() ===
                    option.hex.toLowerCase()
                      ? "border-red-500 ring-2 ring-red-500/20"
                      : "border-white/10"
                  }`}
                  style={{
                    backgroundColor: option.hex,
                    backgroundImage:
                      "linear-gradient(145deg, rgba(255,255,255,0.35), transparent 50%, rgba(0,0,0,0.35))",
                  }}
                />
              ))}
            </div>
          </div>
          {/* CUSTOM COLOUR */}
          <div>
            <p className="mb-3 text-[10px] tracking-[0.2em] text-white/50">
              CUSTOM COLOUR
            </p>
            <div className="flex items-center gap-3">
              <input
                type="color"
                aria-label="Custom alloy colour"
                value={configuration.color}
                onChange={(event) =>
                  changeColor(event.target.value)
                }
                className="h-11 w-14 cursor-pointer rounded-lg border border-white/10 bg-transparent"
              />
              <input
                type="text"
                aria-label="Alloy HEX colour"
                value={
                  hexInput ??
                  configuration.color.toUpperCase()
                }
                maxLength={7}
                onChange={(event) => {
                  const value = event.target.value;
                  setHexInput(value);
                  if (/^#[0-9a-fA-F]{6}$/.test(value)) {
                    onChange({
                      ...configuration,
                      color: value,
                    });
                  }
                }}
                onBlur={() => setHexInput(null)}
                className="min-w-0 flex-1 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-xs uppercase outline-none focus:border-red-500"
              />
            </div>
          </div>
          {/* SURFACE FINISH */}
          <div>
            <p className="mb-3 text-[10px] tracking-[0.2em] text-white/50">
              SURFACE FINISH
            </p>
            <div className="grid grid-cols-2 gap-3">
              {ALLOY_FINISHES.map((finish) => (
                <button
                  key={finish.name}
                  type="button"
                  aria-pressed={
                    configuration.finish === finish.name
                  }
                  onClick={() =>
                    onChange({
                      ...configuration,
                      finish: finish.name,
                      metallic: finish.metallic,
                      roughness: finish.roughness,
                    })
                  }
                  className={`rounded-xl border py-3 text-xs transition-all ${
                    configuration.finish === finish.name
                      ? "border-red-500/50 bg-red-500/10 text-red-400"
                      : "border-white/10 text-white/50 hover:text-white"
                  }`}
                >
                  {finish.name}
                </button>
              ))}
            </div>
          </div>
          {/* METALLIC INTENSITY */}
          <div>
            <div className="mb-3 flex justify-between text-xs">
              <span className="text-white/50">
                Metallic Intensity
              </span>
              <span>
                {Math.round(configuration.metallic * 100)}%
              </span>
            </div>
            <input
              type="range"
              aria-label="Alloy metallic intensity"
              min={0}
              max={1}
              step={0.01}
              value={configuration.metallic}
              onChange={(event) =>
                onChange({
                  ...configuration,
                  finish: "Custom",
                  metallic: Number(event.target.value),
                })
              }
              className="w-full cursor-pointer accent-red-600"
            />
          </div>
          {/* SURFACE ROUGHNESS */}
          <div>
            <div className="mb-3 flex justify-between text-xs">
              <span className="text-white/50">
                Surface Roughness
              </span>
              <span>
                {Math.round(configuration.roughness * 100)}%
              </span>
            </div>
            <input
              type="range"
              aria-label="Alloy surface roughness"
              min={0}
              max={1}
              step={0.01}
              value={configuration.roughness}
              onChange={(event) =>
                onChange({
                  ...configuration,
                  finish: "Custom",
                  roughness: Number(event.target.value),
                })
              }
              className="w-full cursor-pointer accent-red-600"
            />
          </div>
        </div>
      )}
      {/* FACTORY MODE */}
      {isFactory && (
        <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.02] p-4 text-[11px] leading-relaxed text-white/40">
          Factory wheels are active. Select an aftermarket
          alloy to unlock colour and surface customization.
        </div>
      )}
      <p className="mt-5 text-[10px] leading-relaxed text-white/30">
        Digital visualization only. Physical wheel
        compatibility must be verified before installation.
      </p>
    </section>
  );
}
