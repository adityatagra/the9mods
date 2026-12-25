
"use client";

import { useMemo, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Search,
  CarFront,
  Check,
  ChevronDown,
  CalendarDays,
  Settings2,
  RotateCcw,
  Box,
  Lock,
  Layers3,
  X,
} from "lucide-react";

import { vehicles } from "@/data/vehicles";
import BrandLogo from "@/components/vehicles/BrandLogo";

// ==========================================
// MANUFACTURERS
// ==========================================

const manufacturers = [
  ...new Set(vehicles.map((v) => v.manufacturer)),
].sort();

const popularManufacturers = [
  "Maruti Suzuki",
  "Hyundai",
  "Tata",
  "Mahindra",
  "Toyota",
  "Honda",
  "BMW",
  "Volkswagen",
];

// ==========================================
// VEHICLE SELECTION
// ==========================================

function VehicleSelection() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const mode =
    searchParams.get("mode") === "interior"
      ? "interior"
      : "exterior";

  // ==========================================
  // STATE
  // ==========================================

  const [manufacturer, setManufacturer] = useState("");
  const [vehicleId, setVehicleId] = useState("");
  const [year, setYear] = useState("");
  const [variant, setVariant] = useState("");

  const [brandSearch, setBrandSearch] = useState("");
  const [modelSearch, setModelSearch] = useState("");
  const [popularOnly, setPopularOnly] = useState(false);

  // ==========================================
  // FILTERING
  // ==========================================

  const selectedVehicle = vehicles.find(
    (vehicle) => vehicle.id === vehicleId
  );

  const filteredManufacturers = useMemo(() => {
    return manufacturers.filter((brand) => {
      const matchesSearch = brand
        .toLowerCase()
        .includes(brandSearch.trim().toLowerCase());

      const matchesPopularity =
        !popularOnly ||
        popularManufacturers.includes(brand);

      return matchesSearch && matchesPopularity;
    });
  }, [brandSearch, popularOnly]);

  const filteredModels = useMemo(() => {
    return vehicles.filter(
      (vehicle) =>
        vehicle.manufacturer === manufacturer &&
        vehicle.model
          .toLowerCase()
          .includes(modelSearch.trim().toLowerCase())
    );
  }, [manufacturer, modelSearch]);

  // ==========================================
  // SELECTION VALIDATION
  // ==========================================

  const selectionComplete = Boolean(
    selectedVehicle && year && variant
  );

  // Currently supported interactive prototype:
  // Volkswagen Virtus GT 2022 — Exterior only

  const studioReady = Boolean(
    selectionComplete &&
    selectedVehicle?.available &&
    selectedVehicle?.modelPath &&
    selectedVehicle.id === "volkswagen-virtus" &&
    year === "2022" &&
    variant === "GT" &&
    mode === "exterior"
  );

  const currentStep = !manufacturer
    ? 1
    : !selectedVehicle
    ? 2
    : 3;

  // ==========================================
  // EVENT HANDLERS
  // ==========================================

  const selectManufacturer = (brand: string) => {
    setManufacturer(brand);
    setVehicleId("");
    setYear("");
    setVariant("");
    setModelSearch("");
  };

  const selectModel = (id: string) => {
    setVehicleId(id);
    setYear("");
    setVariant("");
  };

  const resetSelection = () => {
    setManufacturer("");
    setVehicleId("");
    setYear("");
    setVariant("");
    setBrandSearch("");
    setModelSearch("");
    setPopularOnly(false);
  };

  const enterStudio = () => {
    if (!studioReady || !selectedVehicle) return;

    const params = new URLSearchParams({
      vehicle: selectedVehicle.id,
      year,
      variant,
    });

    router.push(
      `/studio/${mode}?${params.toString()}`
    );
  };

  const selectClass =
    "w-full appearance-none rounded-lg border border-white/10 bg-[#121214] px-4 py-4 pr-10 text-sm text-white outline-none transition-colors focus:border-red-600 disabled:cursor-not-allowed disabled:opacity-40";

  // ==========================================
  // INTERFACE
  // ==========================================

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070708] text-white">

      {/* AMBIENT BACKGROUND */}

      <div className="pointer-events-none fixed right-0 top-0 h-[500px] w-[500px] rounded-full bg-red-950/10 blur-[150px]" />

      {/* HEADER */}

      <header className="relative z-10 flex items-center justify-between border-b border-white/10 px-6 py-6 lg:px-12">

        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-3 text-sm text-white/50 transition-colors hover:text-white"
        >
          <ArrowLeft size={18} />
          <span className="hidden sm:inline">
            Back to Showroom
          </span>
        </button>

        <div className="text-center">

          <p className="text-[10px] tracking-[0.35em] text-red-500">
            the9mods
          </p>

          <h1 className="mt-1 text-sm font-semibold tracking-[0.2em]">
            VIRTUAL GARAGE
          </h1>

        </div>

        <button
          onClick={resetSelection}
          className="flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
        >
          <RotateCcw size={16} />
          <span className="hidden sm:inline">
            Reset Selection
          </span>
        </button>

      </header>

      <div className="relative mx-auto max-w-[1700px] px-5 py-10 lg:px-12 lg:py-14">

        {/* HERO SECTION */}

        <section className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

          <div>

            <div className="mb-5 flex items-center gap-3">

              <div className="h-px w-10 bg-red-600" />

              <p className="text-[11px] uppercase tracking-[0.35em] text-red-500">
                {mode} customization
              </p>

            </div>

            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              YOUR CAR.
              <br />
              <span className="text-white/40">
                YOUR RULES.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/45">
              Select your vehicle to begin your
              personalized automotive customization
              experience.
            </p>

          </div>

          <div className="flex gap-10">

            <div>
              <p className="text-3xl font-semibold">
                {manufacturers.length}+
              </p>

              <p className="mt-1 text-[10px] uppercase tracking-widest text-white/40">
                Manufacturers
              </p>
            </div>

            <div className="w-px bg-white/10" />

            <div>
              <p className="text-3xl font-semibold">
                {vehicles.length}
              </p>

              <p className="mt-1 text-[10px] uppercase tracking-widest text-white/40">
                Vehicle Models
              </p>
            </div>

          </div>

        </section>

        {/* PROGRESS INDICATOR */}

        <section className="mb-10 grid grid-cols-3 gap-3">

          {[
            "Manufacturer",
            "Vehicle Model",
            "Specifications",
          ].map((step, index) => {

            const stepNumber = index + 1;

            const completed =
              stepNumber < currentStep ||
              (stepNumber === 3 && selectionComplete);

            const active =
              stepNumber === currentStep;

            return (
              <div key={step}>

                <div
                  className={`mb-3 h-1 rounded-full transition-colors ${
                    active || completed
                      ? "bg-red-600"
                      : "bg-white/10"
                  }`}
                />

                <div className="flex items-center gap-2">

                  <span
                    className={`text-xs ${
                      active || completed
                        ? "text-red-500"
                        : "text-white/30"
                    }`}
                  >
                    {completed ? (
                      <Check size={14} />
                    ) : (
                      `0${stepNumber}`
                    )}
                  </span>

                  <span
                    className={`text-xs sm:text-sm ${
                      active || completed
                        ? "text-white"
                        : "text-white/30"
                    }`}
                  >
                    {step}
                  </span>

                </div>

              </div>
            );
          })}

        </section>

        {/* MAIN WORKSPACE */}

        <div className="grid items-start gap-8 xl:grid-cols-[1.2fr_0.8fr]">

          {/* LEFT SELECTION PANEL */}

          <div className="space-y-8">

            {/* STEP 01 — MANUFACTURER */}

            <section className="rounded-2xl border border-white/10 bg-[#101012] p-5 lg:p-8">

              <p className="text-[10px] tracking-[0.3em] text-red-500">
                STEP 01
              </p>

              <h3 className="mt-3 text-xl font-semibold">
                Select Manufacturer
              </h3>

              <p className="mt-2 text-sm text-white/40">
                Choose your vehicle manufacturer.
              </p>

              {/* SEARCH */}

              <div className="relative mt-6">

                <Search
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"
                />

                <input
                  value={brandSearch}
                  onChange={(event) =>
                    setBrandSearch(event.target.value)
                  }
                  placeholder="Search manufacturers..."
                  className="w-full rounded-lg border border-white/10 bg-[#171719] py-4 pl-11 pr-12 text-sm outline-none transition-colors placeholder:text-white/30 focus:border-red-600"
                />

                {brandSearch && (
                  <button
                    aria-label="Clear manufacturer search"
                    onClick={() => setBrandSearch("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
                  >
                    <X size={16} />
                  </button>
                )}

              </div>

              {/* FILTERS */}

              <div className="my-5 flex gap-3">

                <button
                  onClick={() => setPopularOnly(false)}
                  className={`rounded-lg border px-4 py-2 text-xs transition-colors ${
                    !popularOnly
                      ? "border-red-600 bg-red-600/10 text-red-400"
                      : "border-white/10 text-white/40 hover:text-white"
                  }`}
                >
                  All Manufacturers
                </button>

                <button
                  onClick={() => setPopularOnly(true)}
                  className={`rounded-lg border px-4 py-2 text-xs transition-colors ${
                    popularOnly
                      ? "border-red-600 bg-red-600/10 text-red-400"
                      : "border-white/10 text-white/40 hover:text-white"
                  }`}
                >
                  Popular
                </button>

              </div>

              {/* MANUFACTURER CARDS */}

              <div className="grid max-h-[440px] grid-cols-2 gap-3 overflow-y-auto pr-2 sm:grid-cols-3 lg:grid-cols-4">

                {filteredManufacturers.map((brand) => {

                  const active =
                    manufacturer === brand;

                  const modelCount = vehicles.filter(
                    (vehicle) =>
                      vehicle.manufacturer === brand
                  ).length;

                  return (
                    <motion.button
                      key={brand}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() =>
                        selectManufacturer(brand)
                      }
                      className={`relative flex min-h-[125px] flex-col items-center justify-center rounded-xl border p-4 transition-colors ${
                        active
                          ? "border-red-600 bg-red-600/10"
                          : "border-white/10 bg-[#171719] hover:border-white/30"
                      }`}
                    >

                      {active && (
                        <div className="absolute right-2 top-2 rounded-full bg-red-600 p-1">
                          <Check size={12} />
                        </div>
                      )}

                      <BrandLogo brand={brand} />

                      <p className="mt-3 text-center text-xs font-medium">
                        {brand}
                      </p>

                      <p className="mt-1 text-[10px] text-white/35">
                        {modelCount} Models
                      </p>

                    </motion.button>
                  );
                })}

              </div>

              {filteredManufacturers.length === 0 && (
                <p className="py-10 text-center text-sm text-white/40">
                  No manufacturers found.
                </p>
              )}

            </section>

            {/* STEP 02 — VEHICLE MODEL */}

            <AnimatePresence mode="wait">

              {manufacturer && (
                <motion.section
                  key={manufacturer}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="rounded-2xl border border-white/10 bg-[#101012] p-5 lg:p-8"
                >

                  <p className="text-[10px] tracking-[0.3em] text-red-500">
                    STEP 02
                  </p>

                  <h3 className="mt-3 text-xl font-semibold">
                    Select Vehicle Model
                  </h3>

                  <p className="mt-2 text-sm text-white/40">
                    Explore {manufacturer} vehicles.
                  </p>

                  <div className="relative my-6">

                    <Search
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"
                    />

                    <input
                      value={modelSearch}
                      onChange={(event) =>
                        setModelSearch(event.target.value)
                      }
                      placeholder={`Search ${manufacturer} models...`}
                      className="w-full rounded-lg border border-white/10 bg-[#171719] py-4 pl-11 pr-12 text-sm outline-none placeholder:text-white/30 focus:border-red-600"
                    />

                    {modelSearch && (
                      <button
                        aria-label="Clear model search"
                        onClick={() => setModelSearch("")}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
                      >
                        <X size={16} />
                      </button>
                    )}

                  </div>

                  <div className="grid max-h-[460px] grid-cols-2 gap-3 overflow-y-auto pr-2 lg:grid-cols-3">

                    {filteredModels.map((vehicle) => {

                      const active =
                        vehicleId === vehicle.id;

                      const prototypeAvailable =
                        vehicle.id === "volkswagen-virtus" &&
                        vehicle.available &&
                        Boolean(vehicle.modelPath) &&
                        mode === "exterior";

                      return (
                        <motion.button
                          key={vehicle.id}
                          whileHover={{ y: -3 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() =>
                            selectModel(vehicle.id)
                          }
                          className={`relative overflow-hidden rounded-xl border text-left transition-colors ${
                            active
                              ? "border-red-600 bg-red-600/10"
                              : "border-white/10 bg-[#171719] hover:border-white/30"
                          }`}
                        >

                          {active && (
                            <div className="absolute right-2 top-2 z-10 rounded-full bg-red-600 p-1">
                              <Check size={13} />
                            </div>
                          )}

                          <div
                            className="flex h-28 items-center justify-center bg-[#09090b] bg-cover bg-center"
                            style={
                              vehicle.image
                                ? {
                                    backgroundImage: `url("${vehicle.image}")`,
                                  }
                                : undefined
                            }
                          >

                            {!vehicle.image && (
                              <CarFront
                                size={44}
                                strokeWidth={1}
                                className="text-white/20"
                              />
                            )}

                          </div>

                          <div className="p-4">

                            <div className="flex items-center justify-between gap-2">

                              <h4 className="text-sm font-semibold">
                                {vehicle.model}
                              </h4>

                              <ArrowUpRight
                                size={13}
                                className={
                                  active
                                    ? "text-red-500"
                                    : "text-white/30"
                                }
                              />

                            </div>

                            <p className="mt-2 text-[11px] text-white/40">
                              {vehicle.bodyType}
                            </p>

                            <p
                              className={`mt-3 text-[9px] uppercase tracking-widest ${
                                prototypeAvailable
                                  ? "text-green-500"
                                  : "text-white/30"
                              }`}
                            >
                              {prototypeAvailable
                                ? "2022 GT Prototype"
                                : "Coming Soon"}
                            </p>

                          </div>

                        </motion.button>
                      );
                    })}

                  </div>

                  {filteredModels.length === 0 && (
                    <p className="py-10 text-center text-sm text-white/40">
                      No matching vehicles found.
                    </p>
                  )}

                </motion.section>
              )}

            </AnimatePresence>

            {/* STEP 03 — SPECIFICATIONS */}

            <AnimatePresence mode="wait">

              {selectedVehicle && (
                <motion.section
                  key={selectedVehicle.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="rounded-2xl border border-white/10 bg-[#101012] p-5 lg:p-8"
                >

                  <p className="text-[10px] tracking-[0.3em] text-red-500">
                    STEP 03
                  </p>

                  <h3 className="mt-3 text-xl font-semibold">
                    Vehicle Specifications
                  </h3>

                  <div className="mt-7 grid gap-5 sm:grid-cols-2">

                    {/* MANUFACTURING YEAR */}

                    <div>

                      <label
                        htmlFor="vehicle-year"
                        className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/50"
                      >
                        <CalendarDays size={14} />
                        Manufacturing Year
                      </label>

                      <div className="relative">

                        <select
                          id="vehicle-year"
                          value={year}
                          onChange={(event) => {
                            setYear(event.target.value);
                            setVariant("");
                          }}
                          className={selectClass}
                        >

                          <option value="">
                            Select Year
                          </option>

                          {[...selectedVehicle.years]
                            .sort((a, b) => b - a)
                            .map((vehicleYear) => (
                              <option
                                key={vehicleYear}
                                value={vehicleYear}
                              >
                                {vehicleYear}
                              </option>
                            ))}

                        </select>

                        <ChevronDown
                          size={16}
                          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/40"
                        />

                      </div>

                    </div>

                    {/* VARIANT */}

                    <div>

                      <label
                        htmlFor="vehicle-variant"
                        className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/50"
                      >
                        <Settings2 size={14} />
                        Vehicle Variant
                      </label>

                      <div className="relative">

                        <select
                          id="vehicle-variant"
                          value={variant}
                          disabled={!year}
                          onChange={(event) =>
                            setVariant(event.target.value)
                          }
                          className={selectClass}
                        >

                          <option value="">
                            Select Variant
                          </option>

                          {selectedVehicle.variants.map(
                            (vehicleVariant) => (
                              <option
                                key={vehicleVariant}
                                value={vehicleVariant}
                              >
                                {vehicleVariant}
                              </option>
                            )
                          )}

                        </select>

                        <ChevronDown
                          size={16}
                          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/40"
                        />

                      </div>

                    </div>

                  </div>

                  {selectedVehicle.generation ===
                    "Not yet verified" && (
                    <p className="mt-5 text-xs leading-relaxed text-white/35">
                      Vehicle generation, year and variant
                      compatibility are pending verification.
                    </p>
                  )}

                </motion.section>
              )}

            </AnimatePresence>

          </div>

          {/* RIGHT PREVIEW PANEL */}

          <aside className="space-y-5 xl:sticky xl:top-8">

            <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#101012]">

              {/* PREVIEW HEADER */}

              <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">

                <div className="flex items-center gap-3">

                  <Layers3
                    size={18}
                    className="text-red-500"
                  />

                  <h3 className="text-sm font-medium">
                    Vehicle Preview
                  </h3>

                </div>

                <span className="text-[10px] uppercase tracking-widest text-white/35">
                  {mode} studio
                </span>

              </div>

              {/* VEHICLE IMAGE */}

              <div className="relative min-h-[320px] overflow-hidden bg-[radial-gradient(ellipse_at_center,#252529_0%,#09090b_75%)] lg:min-h-[400px]">

                <AnimatePresence mode="wait">

                  <motion.div
                    key={selectedVehicle?.id || "empty"}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0"
                  >

                    {selectedVehicle?.image ? (
                      <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{
                          backgroundImage: `url("${selectedVehicle.image}")`,
                        }}
                      />
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center">

                        <CarFront
                          size={110}
                          strokeWidth={0.7}
                          className="text-white/15"
                        />

                        <p className="mt-5 text-xs uppercase tracking-widest text-white/25">
                          {selectedVehicle
                            ? "Preview Coming Soon"
                            : "Select Your Vehicle"}
                        </p>

                      </div>
                    )}

                  </motion.div>

                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101012] via-transparent to-transparent" />

                {selectedVehicle && (
                  <div className="absolute bottom-6 left-6">

                    <p className="text-xs tracking-[0.25em] text-red-500">
                      {selectedVehicle.manufacturer}
                    </p>

                    <h2 className="mt-2 text-4xl font-bold">
                      {selectedVehicle.model}
                    </h2>

                    <p className="mt-2 text-xs tracking-widest text-white/40">
                      {selectedVehicle.generation}
                    </p>

                  </div>
                )}

              </div>

              {/* VEHICLE SUMMARY */}

              <div className="p-6">

                <div className="space-y-6 border-b border-white/10 pb-6">

                  {[
                    {
                      label: "Manufacturer",
                      value: manufacturer,
                    },
                    {
                      label: "Model",
                      value: selectedVehicle?.model,
                    },
                    {
                      label: "Manufacturing Year",
                      value: year,
                    },
                    {
                      label: "Variant",
                      value: variant,
                    },
                    {
                      label: "Body Type",
                      value: selectedVehicle?.bodyType,
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between gap-4"
                    >

                      <span className="text-[10px] uppercase tracking-widest text-white/40">
                        {item.label}
                      </span>

                      <span className="text-right text-xs font-medium text-white/85">
                        {item.value || "—"}
                      </span>

                    </div>
                  ))}

                </div>

                {/* SELECTION STATUS */}

                {selectionComplete ? (
                  <div className="mt-6 flex items-center gap-4 rounded-lg border border-green-500/20 bg-green-500/5 p-4">

                    <Check
                      size={20}
                      className="shrink-0 text-green-500"
                    />

                    <div>

                      <p className="text-xs font-medium text-green-500">
                        Vehicle selection complete
                      </p>

                      <p className="mt-2 text-[11px] text-white/50">
                        {year} {manufacturer}{" "}
                        {selectedVehicle?.model} {variant}
                      </p>

                    </div>

                  </div>
                ) : (
                  <div className="mt-6 flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.02] p-4">

                    <Box
                      size={18}
                      className="text-white/30"
                    />

                    <p className="text-xs text-white/40">
                      Complete your vehicle selection to continue.
                    </p>

                  </div>
                )}

                {/* ENTER STUDIO BUTTON */}

                <motion.button
                  whileHover={
                    studioReady ? { scale: 1.01 } : {}
                  }
                  whileTap={
                    studioReady ? { scale: 0.98 } : {}
                  }
                  onClick={enterStudio}
                  disabled={!studioReady}
                  className={`mt-6 flex w-full items-center justify-between rounded-lg px-5 py-5 text-[11px] font-semibold uppercase tracking-[0.15em] transition-all ${
                    studioReady
                      ? "cursor-pointer bg-red-600 text-white shadow-lg shadow-red-600/20 hover:bg-red-500"
                      : "cursor-not-allowed bg-white/10 text-white/40"
                  }`}
                >

                  Enter Customization Studio

                  {studioReady ? (
                    <ArrowRight size={18} />
                  ) : (
                    <Lock size={17} />
                  )}

                </motion.button>

                {/* AVAILABILITY MESSAGE */}

                <p className="mt-5 text-center text-[11px] leading-relaxed text-white/40">

                  {studioReady
                    ? "Your interactive 3D prototype is ready."
                    : !selectionComplete
                    ? "Select your manufacturer, model, year and variant."
                    : mode === "interior"
                    ? "The interior customization studio is currently under development."
                    : selectedVehicle?.id === "volkswagen-virtus"
                    ? "The interactive prototype currently supports the 2022 Virtus GT only."
                    : "The interactive 3D model for this vehicle is currently under development."}

                </p>

              </div>

            </section>

            <div className="flex items-center justify-center gap-4 py-4">

              <div className="h-px w-10 bg-red-600/50" />

              <p className="text-[9px] uppercase tracking-[0.3em] text-white/30">
                Engineered for Individuality
              </p>

              <div className="h-px w-10 bg-red-600/50" />

            </div>

          </aside>

        </div>

      </div>

      {/* FOOTER */}

      <footer className="border-t border-white/5 px-6 py-8 text-center">

        <p className="text-[9px] uppercase tracking-[0.3em] text-white/25">
          the9mods / Virtual Garage / Experience 02
        </p>

      </footer>

    </main>
  );
}

// ==========================================
// NEXT.JS SUSPENSE WRAPPER
// ==========================================

export default function VehiclesPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#070708] text-white">

          <div className="mb-5 h-10 w-10 animate-spin rounded-full border-2 border-white/10 border-t-red-600" />

          <p className="text-xs tracking-[0.3em] text-white/50">
            LOADING VIRTUAL GARAGE
          </p>

        </div>
      }
    >
      <VehicleSelection />
    </Suspense>
  );
}
