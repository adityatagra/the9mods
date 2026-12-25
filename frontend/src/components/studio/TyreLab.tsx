"use client";
import { useState } from "react";
import Image from "next/image";
import { CircleDot, Check, RotateCcw } from "lucide-react";
import { TYRE_CATALOGUE, getTyre, getTyreSetPrice, type Tyre } from "@/data/tyreCatalogue";
import { formatAlloyPrice } from "@/data/alloyCatalogue";

interface TyreLabProps {
  tyreId: string;
  onChange: (id: string) => void;
  onFocusWheel: () => void;
}
function Thumbnail({ tyre }: { tyre: Tyre }) {
  const [failed, setFailed] = useState(false);
  return <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-[radial-gradient(ellipse_at_center,#303034_0%,#151517_65%,transparent_100%)]">
    {tyre.thumbnailPath && !failed ? <Image src={tyre.thumbnailPath} alt={tyre.name} fill sizes="(max-width: 1024px) 45vw, 170px" className="object-contain p-2 transition-transform group-hover:scale-105" onError={() => setFailed(true)} /> : <div className="absolute inset-0 flex items-center justify-center text-white/40"><CircleDot size={48} strokeWidth={1.3}/></div>}
  </div>;
}
export default function TyreLab({ tyreId, onChange, onFocusWheel }: TyreLabProps) {
  const selected = getTyre(tyreId);
  const factory = selected.id === "factory";
  function select(id: string) { onChange(id); onFocusWheel(); }
  return <section className="border-t border-white/10 py-8">
    <div className="mb-6 flex items-center justify-between gap-2">
      <div className="flex items-center gap-3"><div className="h-7 w-1 rounded-full bg-red-600"/><div><p className="text-[9px] tracking-[0.2em] text-white/30">CUSTOMIZATION 03</p><h3 className="mt-1 text-sm font-semibold">Premium Tyre Lab</h3></div></div>
      <button type="button" onClick={() => select("factory")} className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-[10px] text-white/50 hover:border-red-500 hover:text-white"><RotateCcw size={13}/>Reset</button>
    </div>
    <p className="mb-5 text-xs leading-relaxed text-white/40">Explore five original tread designs independently of your alloy selection.</p>
    <div className="mb-5 rounded-2xl border border-red-500/20 bg-red-500/[0.04] p-5">
      <div className="flex items-center gap-4"><div className="w-24 shrink-0"><Thumbnail key={selected.id} tyre={selected}/></div><div><p className="text-[9px] tracking-[0.2em] text-red-500">CURRENT SELECTION</p><h4 className="mt-2 text-sm font-semibold">{selected.name}</h4><p className="mt-1 text-[10px] leading-relaxed text-white/40">{selected.description}</p></div></div>
      <button type="button" onClick={onFocusWheel} className="mt-4 w-full rounded-lg border border-white/10 py-2.5 text-[10px] uppercase tracking-widest text-white/60 hover:border-red-500 hover:text-white">Inspect Tyres</button>
    </div>
    <p className="mb-3 text-[10px] tracking-[0.2em] text-white/50">TYRE COLLECTION</p>
    <div className="grid grid-cols-2 gap-3">{TYRE_CATALOGUE.map(tyre => <button key={tyre.id} type="button" aria-pressed={selected.id === tyre.id} onClick={() => select(tyre.id)} className={`group relative flex min-w-0 flex-col items-center rounded-xl border p-2.5 transition-all focus-visible:outline focus-visible:outline-red-500 ${selected.id === tyre.id ? "border-red-500/60 bg-red-500/10" : "border-white/10 bg-white/[0.02] hover:border-white/30"}`}>
      {selected.id === tyre.id && <span className="absolute right-2 top-2 z-10 rounded-full bg-red-600 p-1"><Check size={10}/></span>}
      <Thumbnail tyre={tyre}/><span className="mt-3 text-[11px] font-medium">{tyre.name}</span><span className="mt-2 text-sm font-semibold tabular-nums">{tyre.id === "factory" ? "Included" : formatAlloyPrice(getTyreSetPrice(tyre.id))}</span><span className="mt-1 text-[10px] text-white/50">{tyre.id === "factory" ? "No upgrade cost" : `${formatAlloyPrice(tyre.pricePerTyre)} / tyre · Set of 4`}</span>
    </button>)}</div>
    <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4" aria-live="polite">
      <p className="text-[10px] tracking-[0.2em] text-white/50">TYRE BUILD ESTIMATE</p>
      <dl className="mt-4 space-y-3 text-xs"><div className="flex justify-between"><dt className="text-white/60">Price per tyre</dt><dd>{formatAlloyPrice(selected.pricePerTyre)}</dd></div><div className="flex justify-between"><dt className="text-white/60">Upgrade quantity</dt><dd>{factory ? 0 : 4}</dd></div></dl>
      <div className="mt-4 border-t border-white/10 pt-4"><p className="text-[10px] tracking-widest text-white/50">ESTIMATED TYRE TOTAL</p><p className="mt-1 text-2xl font-semibold text-red-400">{formatAlloyPrice(getTyreSetPrice(selected.id))}</p></div>
      <p className="mt-3 text-[10px] leading-relaxed text-white/50">Provisional catalogue prices. Taxes and tyre fitting excluded.</p>
    </div>
    <p className="mt-5 text-[10px] leading-relaxed text-white/40">Digital visualization only. Tread designs are not tested performance ratings. Physical fitment must be verified before installation.</p>
  </section>;
}
