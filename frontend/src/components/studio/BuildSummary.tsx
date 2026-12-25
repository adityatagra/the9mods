"use client";



import { calculateAlloyPrice, formatAlloyPrice, ALLOY_PRICING_LABEL } from "@/data/alloyCatalogue";



import { getTyre, getTyreSetPrice } from "@/data/tyreCatalogue";

interface BuildSummaryProps {
  tyreId?: string;
  tyreSupported?: boolean;

  alloyId: string;

  includeInstallation: boolean;

  onInstallationChange: (value: boolean) => void;

  alloySupported: boolean;

}



export default function BuildSummary({ alloyId, includeInstallation, onInstallationChange, alloySupported, tyreId = "factory", tyreSupported = false }: BuildSummaryProps) {

  const estimate = calculateAlloyPrice(alloySupported ? alloyId : "factory", includeInstallation);

  const tyre = getTyre(tyreSupported ? tyreId : "factory");
  const tyreSubtotal = getTyreSetPrice(tyre.id);
  const rows = [

    { label: "Exterior paint", value: "Not priced" },

    { label: alloySupported ? `${estimate.alloyName}${estimate.quantity ? ` × ${estimate.quantity}` : ""}` : "Alloy upgrades", value: alloySupported ? formatAlloyPrice(estimate.subtotal) : "Unavailable" },

    { label: tyreSupported ? `${tyre.name} (tyres)${tyre.id !== "factory" ? " × 4" : ""}` : "Tyres", value: tyreSupported ? formatAlloyPrice(tyreSubtotal) : "Unavailable" },
    { label: "Alloy installation & balancing", value: formatAlloyPrice(estimate.installationCost) },

  ];

  return (

    <section className="mt-6 border-t border-white/10 pt-5" aria-label="Global build cost estimate">

      <h4 className="text-[10px] font-medium tracking-[0.2em] text-red-400">BUILD COST ESTIMATE</h4>

      <div className="mt-4 space-y-3">

        {rows.map(row => (

          <div key={row.label} className="flex items-center justify-between gap-3 text-xs">

            <span className="text-white/50">{row.label}</span>

            <span className="text-right font-medium tabular-nums">{row.value}</span>

          </div>

        ))}

      </div>

      {alloySupported && estimate.quantity > 0 && (

        <label className="mt-4 flex cursor-pointer items-center gap-3 rounded-lg border border-white/10 p-3 text-xs text-white/70">

          <input type="checkbox" checked={includeInstallation} onChange={event => onInstallationChange(event.target.checked)} className="accent-red-600" />

          Include installation &amp; balancing

        </label>

      )}

      <div className="mt-5 border-t border-white/10 pt-4" aria-live="polite" aria-atomic="true">

        <p className="text-[10px] tracking-widest text-white/50">ESTIMATED PRICED UPGRADES</p>

        <p className="mt-2 text-3xl font-semibold tabular-nums text-red-400">{formatAlloyPrice(estimate.total + tyreSubtotal)}</p>

      </div>

      <p className="mt-3 text-[10px] leading-relaxed text-white/40">{ALLOY_PRICING_LABEL}. Alloy and tyre upgrades plus selected alloy fitting are included. Paint, taxes, tyre fitting and future modifications are excluded. Not a supplier quotation.</p>

    </section>

  );

}
