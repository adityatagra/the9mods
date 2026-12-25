"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import CinematicIntro from "@/components/cinematic/CinematicIntro";
import ShowroomNavigation from "@/components/showroom/ShowroomNavigation";
import { Armchair, ArrowUpRight, CarFront, RotateCcw, X } from "lucide-react";
export default function Home() {
  const router = useRouter();
  const [showIgnition, setShowIgnition] = useState(true);
  const [selectedExperience, setSelectedExperience] =
    useState<string | null>(null);
  useEffect(() => {
    if (!selectedExperience) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedExperience(null);
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [selectedExperience]);

  // Handle showroom navigation
  const handleExperienceSelect = (experience: string) => {
    if (experience === "EXTERIOR") {
      setSelectedExperience(null);
      router.push("/vehicles?mode=exterior");
      return;
    }
    if (experience === "INTERIOR") {
      setSelectedExperience(null);
      router.push("/vehicles?mode=interior");
      return;
    }
    setSelectedExperience(experience);
  };
  // Replay cinematic introduction
  const replayIntro = () => {
    setSelectedExperience(null);
    setShowIgnition(true);
  };
  return (
    <>
      {/* Cinematic introduction */}
      {showIgnition && (
        <CinematicIntro
          onComplete={() => setShowIgnition(false)}
        />
      )}
      {/* Main showroom */}
      <main
        className="
          relative min-h-[100svh]
          overflow-hidden bg-black text-white
        "
      >
        {/* BMW cinematic closing frame */}
        <div
          className="
            absolute inset-0
            bg-cover bg-center bg-no-repeat
          "
          style={{
            backgroundImage:
              "url('/assets/video/bmw-closing.png')",
          }}
        />
        {/* Left-side gradient for navigation */}
        <div
          className="
            pointer-events-none absolute inset-0
            bg-gradient-to-r
            from-black/85 via-black/10 to-transparent
          "
        />
        {/* Top and bottom cinematic shading */}
        <div
          className="
            pointer-events-none absolute inset-0
            bg-gradient-to-t
            from-black/80 via-transparent to-black/30
          "
        />
        {/* Header */}
        <header
          className="
            absolute left-0 top-0 z-20
            flex w-full items-center justify-between
            px-6 py-7 md:px-12
          "
        >
          {/* Brand identity */}
          <div>
            <h1
              className="
                text-xl font-black
                tracking-[0.15em] md:text-2xl
              "
            >
              the9<span className="text-red-600">mods</span>
            </h1>
            <p
              className="
                mt-2 text-[8px]
                tracking-[0.35em] text-zinc-400
              "
            >
              LUXURY MEETS PERFORMANCE
            </p>
          </div>
          {/* Replay cinematic button */}
          <button
            onClick={replayIntro}
            aria-label="Replay cinematic introduction"
            className="
              flex items-center gap-2
              rounded-md border border-white/15
              bg-black/40 px-4 py-3
              text-[10px] tracking-widest
              backdrop-blur-md
              transition-colors duration-300
              hover:border-red-500/60
              hover:bg-white/[0.05]
            "
          >
            <RotateCcw size={14} />
            <span className="hidden sm:inline">
              REPLAY INTRO
            </span>
          </button>
        </header>
        {/* Left-side vertical showroom navigation */}
        <section
          className="
            relative z-10 flex min-h-[100svh]
            items-end justify-start
            px-6 pb-24 pt-32
            md:items-center md:px-12
            lg:pl-20
          "
        >
          <ShowroomNavigation
            visible={!showIgnition}
            onSelect={handleExperienceSelect}
          />
        </section>
        {/* BMW vehicle information */}
        <div
          className="
            absolute bottom-16 right-6 z-10
            hidden text-right
            md:block md:right-12
          "
        >
          {/* Red accent line */}
          <div
            className="
              mb-4 ml-auto
              h-[2px] w-12 bg-red-600
            "
          />
          <p
            className="
              text-[10px] tracking-[0.3em]
              text-zinc-400
            "
          >
            FEATURED MACHINE
          </p>
          <h2
            className="
              mt-2 text-3xl
              font-bold tracking-tight
            "
          >
            BMW M4
          </h2>
          <p
            className="
              mt-1 text-xs
              tracking-[0.25em] text-zinc-400
            "
          >
            COMPETITION G82
          </p>
        </div>
        {/* Footer */}
        <footer
          className="
            absolute bottom-5 right-6
            text-[9px] tracking-[0.2em]
            text-zinc-500 md:right-12
          "
        >
          the9mods / EXPERIENCE 01
        </footer>
        {/* Customization choices and marketplace preview */}
        {selectedExperience && (
          <div
            className="
              fixed inset-0 z-50
              flex items-center justify-center
              bg-black/75 p-6 backdrop-blur-md
            "
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="experience-title"
              className="
                relative w-full max-w-md
                rounded-lg border border-white/15
                bg-zinc-950 p-10
              "
            >
              {/* Close modal */}
              <button
                aria-label="Close experience"
                onClick={() =>
                  setSelectedExperience(null)
                }
                className="
                  absolute right-5 top-5
                  text-zinc-400 transition-colors
                  hover:text-white
                "
              >
                <X size={20} />
              </button>
              {/* Modal brand */}
              <p
                className="
                  text-xs tracking-[0.3em]
                  text-red-500
                "
              >
                the9mods
              </p>
              {/* Selected experience */}
              <h2
                id="experience-title"
                className="
                  mt-5 text-2xl font-bold md:text-3xl
                "
              >
                {selectedExperience}
              </h2>
              {selectedExperience === "CUSTOMIZATION ZONE" ? (
                <>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    Choose how you want to personalize your vehicle.
                  </p>
                  <div className="mt-6 grid gap-3">
                    {[
                      { title: "EXTERIOR", description: "Redefine your presence", icon: CarFront },
                      { title: "INTERIOR", description: "Craft your cockpit", icon: Armchair },
                    ].map(({ title, description, icon: Icon }) => (
                      <button
                        key={title}
                        type="button"
                        onClick={() => handleExperienceSelect(title)}
                        className="group flex w-full items-center gap-4 rounded-md border border-white/15 bg-white/[0.03] p-4 text-left transition-colors hover:border-red-500/70 hover:bg-red-950/20 focus-visible:outline-2 focus-visible:outline-red-500"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-white/10 text-zinc-400 group-hover:text-red-500">
                          <Icon size={23} strokeWidth={1.5} />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs font-bold tracking-[0.16em]">{title}</p>
                          <p className="mt-1 text-[11px] text-zinc-400">{description}</p>
                        </div>
                        <ArrowUpRight size={17} className="text-zinc-500 group-hover:text-red-500" />
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <p className="mt-5 text-sm leading-relaxed text-zinc-400">
                  Marketplace is currently under development.
                </p>
              )}
              {/* Return button */}
              <button
                onClick={() =>
                  setSelectedExperience(null)
                }
                className="
                  mt-8 rounded-md
                  border border-white/20
                  px-6 py-3
                  text-xs tracking-widest
                  transition-colors duration-300
                  hover:border-red-500
                  hover:bg-red-950/20
                "
              >
                RETURN TO SHOWROOM
              </button>
            </div>
          </div>
        )}
      </main>
    </>
  );
}
