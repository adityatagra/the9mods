"use client";
import {
  useState,
  useEffect,
  useRef,
  Suspense,
} from "react";
import {
  useRouter,
  useSearchParams,
} from "next/navigation";
import {
  ArrowLeft,
  RotateCcw,
  RotateCw,
  Box,
  Settings2,
  Camera,
  CarFront,
  Car,
  CircleDot,
  ArrowUpRight,
  Film,
  Maximize,
  Minimize,
  X,
  Sparkles,
} from "lucide-react";
import BudgetAdvisor from "@/components/studio/BudgetAdvisor";
import type { RecommendedBuild } from "@/data/budgetRecommendations";
import type { PlanItem } from "@/data/accessoryCatalogue";
import VehicleCanvas from "@/components/studio/VehicleCanvas";
import AlloyLab, {
  DEFAULT_ALLOY_CONFIGURATION,
  type AlloyConfiguration,
} from "@/components/studio/AlloyLab";
import TyreLab from "@/components/studio/TyreLab";
import { getTyre } from "@/data/tyreCatalogue";
import { getTyreFitment } from "@/data/tyreFitments";
import { getAlloy } from "@/data/alloyCatalogue";
import BuildSummary from "@/components/studio/BuildSummary";
import { getWheelFitment } from "@/data/wheelFitments";
import GraphicsSettings from "@/components/studio/GraphicsSettings";
import useGraphicsQuality from "@/hooks/useGraphicsQuality";
import {
  getStudioVehicle,
  type StudioVehicle,
} from "@/data/studioVehicles";
import {
  CAMERA_PRESET_LIST,
  DEFAULT_CAMERA_PRESET,
  type CameraPresetId,
} from "@/data/cameraPresets";
// ==========================================
// CAMERA ICONS
// ==========================================
const CAMERA_ICONS = {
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
// ==========================================
// STUDIO PROPS
// ==========================================
interface ExteriorStudioProps {
  vehicle: StudioVehicle;
  year: string;
  variant: string;
}
// ==========================================
// EXTERIOR CUSTOMIZATION STUDIO
// ==========================================
function ExteriorStudio({
  vehicle,
  year,
  variant,
}: ExteriorStudioProps) {
  const router = useRouter();
  const [panel, setPanel] = useState<"alloys" | "tyres" | "build" | "advisor" | null>(null);
  const [viewsOpen, setViewsOpen] = useState(false);
  const viewportRef = useRef<HTMLElement>(null);
  const graphicsRef = useRef<HTMLDivElement>(null);
  // GRAPHICS QUALITY
  const {
    quality,
    setQuality,
    initialized,
  } = useGraphicsQuality();
  const [graphicsOpen, setGraphicsOpen] =
    useState(false);
  // Fixed body finish: not a user-editable customization.
  const bodyPaint = {
    color: "#141414",
    metallic: 0,
    roughness: 0.85,
    clearcoat: 0,
  } as const;
  // CUSTOMIZATION STATE
  const [alloyConfiguration, setAlloyConfiguration] =
    useState<AlloyConfiguration>({ ...DEFAULT_ALLOY_CONFIGURATION });
  const [includeInstallation, setIncludeInstallation] = useState(true);
  const [tyreId, setTyreId] = useState("factory");
  const [plannedItems, setPlannedItems] = useState<PlanItem[]>([]);
  const [planBudget, setPlanBudget] = useState<number | null>(null);
  const [planReserve, setPlanReserve] = useState(0);
  const tyreSupported = Boolean(getTyreFitment(vehicle.modelPath));
  const alloySupported = Boolean(getWheelFitment(vehicle.modelPath));
  const [autoRotate, setAutoRotate] =
    useState(false);
  const [resetVersion, setResetVersion] =
    useState(0);
  // CAMERA STATE
  const [cameraPreset, setCameraPreset] =
    useState<CameraPresetId>(
      DEFAULT_CAMERA_PRESET
    );
  const [
    cameraTransitionVersion,
    setCameraTransitionVersion,
  ] = useState(0);
  // FULLSCREEN STATE
  const [isFullscreen, setIsFullscreen] =
    useState(false);
  const [fullscreenError, setFullscreenError] =
    useState("");
  const vehicleName =
    `${vehicle.manufacturer} ${vehicle.model} ${variant}`;
  // ==========================================
  // CAMERA HANDLERS
  // ==========================================
  const changeCamera = (
    preset: CameraPresetId
  ) => {
    setAutoRotate(false);
    setCameraPreset(preset);
    setCameraTransitionVersion(
      (previous) => previous + 1
    );
  };
  const resetCamera = () => {
    changeCamera(DEFAULT_CAMERA_PRESET);
  };
  // ==========================================
  // RESET CUSTOMIZATION
  // ==========================================
  const resetCustomization = () => {
    setAlloyConfiguration({ ...DEFAULT_ALLOY_CONFIGURATION });
    setIncludeInstallation(true);
    setTyreId("factory");
    setPlannedItems([]);
    setPlanBudget(null);
    setPlanReserve(0);
    setAutoRotate(false);
    setResetVersion(
      (previous) => previous + 1
    );
    resetCamera();
  };
  // ==========================================
  // FULLSCREEN CONTROLLER
  // ==========================================
  const toggleFullscreen = async () => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    setFullscreenError("");
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        if (!viewport.requestFullscreen) {
          setFullscreenError(
            "Fullscreen is unavailable in this browser."
          );
          return;
        }
        await viewport.requestFullscreen();
      }
    } catch (error) {
      console.error(
        "Fullscreen error:",
        error
      );
      setFullscreenError(
        "Unable to enter or exit fullscreen."
      );
    }
  };
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(
        document.fullscreenElement ===
          viewportRef.current
      );
    };
    document.addEventListener(
      "fullscreenchange",
      handleFullscreenChange
    );
    return () => {
      document.removeEventListener(
        "fullscreenchange",
        handleFullscreenChange
      );
    };
  }, []);
  // ==========================================
  // GRAPHICS POPUP CONTROLLER
  // ==========================================
  useEffect(() => {
    if (!graphicsOpen) return;
    const handleEscape = (
      event: KeyboardEvent
    ) => {
      if (event.key === "Escape") {
        setGraphicsOpen(false);
      }
    };
    const handleOutsideClick = (
      event: PointerEvent
    ) => {
      if (
        graphicsRef.current &&
        !graphicsRef.current.contains(
          event.target as Node
        )
      ) {
        setGraphicsOpen(false);
      }
    };
    document.addEventListener(
      "keydown",
      handleEscape
    );
    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );
    return () => {
      document.removeEventListener(
        "keydown",
        handleEscape
      );
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );
    };
  }, [graphicsOpen]);
  const advisorSupported = vehicle.modelPath === "/assets/models/volkswagen-virtus/volkswagen-virtus.glb" && (alloySupported || tyreSupported);
  const applyRecommendedBuild = (build: RecommendedBuild) => {
    if (!advisorSupported) return;
    setAlloyConfiguration({
      ...DEFAULT_ALLOY_CONFIGURATION,
      id: build.alloy.id,
      color: build.alloy.defaultColor,
    });
    setTyreId(build.tyre.id);
    setPlannedItems(build.plannedItems);
    setPlanBudget(build.budget);
    setPlanReserve(build.reserve);
    setIncludeInstallation(true);
    setResetVersion(previous => previous + 1);
    setPanel(null);
    changeCamera("side");
  };
  const alloy = getAlloy(alloyConfiguration.id);
  const tyre = getTyre(tyreId);
  const total = (alloySupported && alloy.id !== 'factory' ? alloy.pricePerWheel * 4 + (includeInstallation ? alloy.installationCost : 0) : 0) + (tyreSupported ? tyre.pricePerTyre * 4 : 0);
  const plannedCost = plannedItems.reduce((sum, item) => sum + item.parts + item.fitting, 0);
  const planTotal = total + plannedCost;
  const money = (value: number) => new Intl.NumberFormat('en-IN', {style:'currency',currency:'INR',maximumFractionDigits:0}).format(value);
  const openPanel = (next: typeof panel) => { setPanel(panel === next ? null : next); if(next === 'alloys' || next === 'tyres') changeCamera('wheel'); else changeCamera('side'); };
  return (
    <main className="min-h-screen bg-[#080808] p-3 text-[#f5f5f5] md:p-6">
      <div className="mx-auto max-w-[1600px] overflow-hidden rounded-[28px] border border-white/10 bg-[#101012] shadow-xl">
        <header className="relative z-40 border-b border-red-600/25 flex flex-wrap items-center justify-between gap-4 px-5 py-5 md:px-10">
          <button onClick={() => router.push('/vehicles?mode=exterior')} className="flex items-center gap-2 text-xs font-semibold tracking-widest"><ArrowLeft size={16}/> the9mods</button>
          <nav className="flex items-center gap-5 text-sm"><button onClick={() => router.push('/vehicles?mode=exterior')}>Models</button><button className="font-semibold underline decoration-[#e50914] underline-offset-8" onClick={() => {setPanel(null);changeCamera('side');}}>Exterior</button><button onClick={() => router.push('/vehicles?mode=interior')}>Interior</button><button onClick={() => openPanel('build')}>My Build</button></nav>
          <div ref={graphicsRef} className="relative flex items-center gap-3">
            <button title="Display settings" aria-label="Display settings" onClick={() => setGraphicsOpen(!graphicsOpen)}><Settings2 size={19}/></button>
            <button title="Reset customization" aria-label="Reset customization" onClick={resetCustomization}><RotateCcw size={19}/></button>
            {graphicsOpen && <div className="absolute right-0 top-9 z-50 w-[min(320px,85vw)] rounded-2xl bg-[#111114] p-5 text-white shadow-xl"><div className="mb-4 flex justify-between"><b>Display settings</b><button onClick={() => setGraphicsOpen(false)} aria-label="Close"><X size={18}/></button></div><GraphicsSettings quality={quality} onChange={setQuality}/></div>}
          </div>
        </header>
        <section ref={viewportRef} className={`relative overflow-hidden bg-[#080808] ${isFullscreen ? 'h-screen w-screen' : 'h-[48vh] min-h-[300px] md:h-[52vh]'}`}>
          {initialized ? <VehicleCanvas backgroundTitle={`${vehicle.model} ${variant}`} modelPath={vehicle.modelPath} paintMaterialNames={vehicle.paintMaterials} color={bodyPaint.color} metallic={bodyPaint.metallic} roughness={bodyPaint.roughness} clearcoat={bodyPaint.clearcoat} alloyId={alloyConfiguration.id} tyreId={tyreSupported ? tyreId : 'factory'} alloyColor={alloyConfiguration.color} alloyMetallic={alloyConfiguration.metallic} alloyRoughness={alloyConfiguration.roughness} autoRotate={autoRotate} quality={quality} cameraPreset={cameraPreset} cameraTransitionVersion={cameraTransitionVersion}/> : <div className="grid h-full place-items-center">Loading vehicle…</div>}
          <div className="absolute right-4 top-1/2 z-20 flex -translate-y-1/2 flex-col gap-2 md:right-8">
            <button title="Camera views" aria-label="Camera views" onClick={() => setViewsOpen(!viewsOpen)} className="rounded-full border border-white/10 bg-[#151517] p-3 shadow-sm hover:border-red-600/70"><Camera size={17}/></button>
            <button title="Auto rotate" aria-label="Auto rotate" aria-pressed={autoRotate} disabled={cameraPreset==='wheel'} onClick={() => setAutoRotate(!autoRotate)} className={`rounded-full p-3 shadow-sm disabled:opacity-40 ${autoRotate?'bg-[#e50914] text-white':'bg-[#222225]'}`}><RotateCw size={17}/></button>
            <button title="Reset view" aria-label="Reset view" onClick={resetCamera} className="rounded-full border border-white/10 bg-[#151517] p-3 shadow-sm hover:border-red-600/70"><RotateCcw size={17}/></button>
            <button title="Fullscreen" aria-label="Toggle fullscreen" onClick={toggleFullscreen} className="rounded-full border border-white/10 bg-[#151517] p-3 shadow-sm hover:border-red-600/70">{isFullscreen?<Minimize size={17}/>:<Maximize size={17}/>}</button>
          </div>
          {viewsOpen && <div className="absolute right-16 top-4 z-30 grid max-h-[90%] grid-cols-2 gap-2 overflow-auto rounded-2xl bg-[#222225] p-3 shadow-xl">{CAMERA_PRESET_LIST.map(preset=>{const Icon=CAMERA_ICONS[preset.id];return <button key={preset.id} onClick={()=>{changeCamera(preset.id);setViewsOpen(false);}} className={`flex items-center gap-2 rounded-lg p-2 text-xs ${cameraPreset===preset.id?'bg-[#e50914] text-white':'hover:bg-white/10'}`}><Icon size={16}/>{preset.name}</button>;})}</div>}
          <p className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[#151517]/90 px-4 py-1 text-[11px] text-neutral-400">360° · Drag to explore</p>
          {fullscreenError && <button onClick={()=>setFullscreenError('')} className="absolute left-4 top-4 rounded-lg bg-[#222225] p-3 text-xs">{fullscreenError} ×</button>}
        </section>
        <section className="px-5 pb-6 pt-5 md:px-10">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs text-neutral-400">{year} · Exterior customization</p><h1 className="text-2xl font-semibold tracking-tight md:text-3xl">{vehicleName}</h1></div><div className="flex items-center gap-4"><div className="text-right"><p className="text-xs text-neutral-400">{plannedItems.length ? "Estimated plan" : "Estimated upgrades"}</p><p className="text-2xl font-semibold">{money(planTotal)}</p></div>{advisorSupported && <button onClick={()=>openPanel('advisor')} className="flex items-center gap-2 rounded-full border border-red-500/60 px-4 py-3 text-xs font-medium text-white hover:bg-red-950/30"><Sparkles size={15}/> AI Build</button>}<button onClick={()=>openPanel('build')} className="rounded-full bg-[#e50914] hover:bg-red-600 px-5 py-3 text-xs text-white">View build</button></div></div>
          <div className={`grid grid-cols-1 gap-3 ${alloySupported && tyreSupported ? "sm:grid-cols-3" : alloySupported || tyreSupported ? "sm:grid-cols-2" : ""}`}>
            {alloySupported && <button onClick={()=>openPanel('alloys')} className="rounded-2xl bg-[#151517] border border-white/10 p-4 text-left hover:bg-[#222225] hover:border-red-600/60 transition-colors"><b className="text-sm">Alloy wheels</b><div className="my-2 flex h-12 items-center">{alloy.thumbnailPath?<img src={alloy.thumbnailPath} alt="" className="h-12 w-12 object-contain"/>:<CircleDot size={38} strokeWidth={1}/>}</div><p className="text-xs text-neutral-400">{alloy.name}</p></button>}
            {tyreSupported && <button onClick={()=>openPanel('tyres')} className="rounded-2xl bg-[#151517] border border-white/10 p-4 text-left hover:bg-[#222225] hover:border-red-600/60 transition-colors"><b className="text-sm">Tyres</b><div className="my-2 flex h-12 items-center">{tyre.thumbnailPath?<img src={tyre.thumbnailPath} alt="" className="h-12 w-12 object-contain"/>:<CircleDot size={38} strokeWidth={2}/>}</div><p className="text-xs text-neutral-400">{tyre.name}</p></button>}
            <button onClick={()=>openPanel('build')} className="rounded-2xl bg-[#151517] border border-white/10 p-4 text-left hover:bg-[#222225] hover:border-red-600/60 transition-colors"><b className="text-sm">My build</b><p className="my-3 text-xl font-semibold">{money(planTotal)}</p><p className="text-xs text-neutral-400">Review modifications</p></button>
          </div>
        </section>
      </div>
      {panel && <aside className={`fixed bottom-4 right-4 top-20 z-50 flex ${panel==='advisor'?'w-[min(460px,calc(100vw-32px))]':'w-[min(380px,calc(100vw-32px))]'} flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#101012] text-white shadow-2xl`}><div className="flex items-center justify-between border-b border-white/10 p-5"><h2 className="text-lg font-semibold capitalize">{panel==='build'?'My build':panel==='advisor'?'Build advisor':panel}</h2><button aria-label="Close customization" onClick={()=>{setPanel(null);changeCamera('side');}}><X size={20}/></button></div><div className="overflow-y-auto p-5">
        {panel==='advisor' && advisorSupported && <BudgetAdvisor modelPath={vehicle.modelPath} vehicleName={vehicleName} alloySupported={alloySupported} tyreSupported={tyreSupported} onApply={applyRecommendedBuild}/> }
        {panel==='alloys' && alloySupported && <AlloyLab key={`alloy-${resetVersion}`} configuration={alloyConfiguration} onChange={setAlloyConfiguration} includeInstallation={includeInstallation} setIncludeInstallation={setIncludeInstallation} onFocusWheel={()=>changeCamera('wheel')}/>}
        {panel==='tyres' && tyreSupported && <TyreLab tyreId={tyreId} onChange={setTyreId} onFocusWheel={()=>changeCamera('wheel')}/>}
        {panel==='build' && <><h3 className="mb-4 font-semibold">{vehicleName}</h3><p className="mb-2 text-sm">Body finish: Matte black</p><p className="mb-2 text-sm">{alloy.name}</p><p className="mb-4 text-sm">{tyre.name}</p><BuildSummary tyreId={tyreSupported?tyreId:'factory'} tyreSupported={tyreSupported} alloyId={alloySupported?alloyConfiguration.id:'factory'} includeInstallation={includeInstallation} onInstallationChange={setIncludeInstallation} alloySupported={alloySupported}/>{planBudget !== null && <section className="mt-5 space-y-3 rounded-xl border border-white/10 p-4"><h3 className="text-sm font-semibold">Complete car plan</h3><p className="text-xs text-neutral-400">Concept-only items · not rendered or verified for purchase.</p>{plannedItems.map(item=><div key={item.id} className="flex items-start justify-between gap-3 text-xs"><span>{item.name}</span><span>{money(item.parts+item.fitting)}</span></div>)}<div className="border-t border-white/10 pt-3 text-sm">Wheel preview: {money(total)}<br/>Planned allowances: {money(plannedCost)}<br/><b>Estimated total: {money(planTotal)}</b><br/><span className={planTotal>planBudget?"text-red-400":"text-emerald-400"}>{planTotal>planBudget?`${money(planTotal-planBudget)} over original budget`:`${money(planBudget-planTotal)} left in original budget`}</span><br/><span className={planTotal>planBudget-planReserve?"text-amber-400":"text-neutral-400"}>Contingency target: {money(planReserve)}{planTotal>planBudget-planReserve?" · reserve partly used":" · preserved"}</span></div><button onClick={()=>{setPlannedItems([]);setPlanBudget(null);
    setPlanReserve(0);}} className="text-xs text-red-400">Clear plan allowances</button></section>}</>}
      </div></aside>}
    </main>
  );
}
function StudioController() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const vehicleId =
    searchParams.get("vehicle") || "";
  const year =
    searchParams.get("year") || "";
  const variant =
    searchParams.get("variant") || "";
  const vehicle = getStudioVehicle(
    vehicleId,
    year,
    variant,
    "exterior"
  );
  // UNSUPPORTED VEHICLE
  if (!vehicle) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#080808] px-6 text-center text-white">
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
          This vehicle configuration is not
          currently supported by our interactive
          exterior studio. Please select an
          available vehicle.
        </p>
        <button
          type="button"
          onClick={() =>
            router.push(
              "/vehicles?mode=exterior"
            )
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
// ==========================================
// PAGE ENTRY POINT
// ==========================================
export default function ExteriorStudioPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#080808] text-white">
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
