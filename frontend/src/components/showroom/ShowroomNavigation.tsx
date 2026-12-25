"use client";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import {
  CarFront,
  ShoppingBag,
  ArrowUpRight,
} from "lucide-react";
const experiences = [
  {
    id: "01",
    title: "CUSTOMIZATION ZONE",
    description: "Make it uniquely yours",
    icon: CarFront,
  },
  {
    id: "02",
    title: "MARKETPLACE",
    description: "Discover premium upgrades",
    icon: ShoppingBag,
  },
];
interface ShowroomNavigationProps {
  visible: boolean;
  onSelect: (experience: string) => void;
}
export default function ShowroomNavigation({
  visible,
  onSelect,
}: ShowroomNavigationProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  // Prepare animation before browser paint
  useLayoutEffect(() => {
    if (!panelRef.current || !visible) return;
    const context = gsap.context(() => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reducedMotion) {
        gsap.set(panelRef.current, {
          autoAlpha: 1,
        });
        return;
      }
      // Hide every element before revealing the panel
      gsap.set(".showroom-heading", {
        autoAlpha: 0,
        x: -20,
      });
      gsap.set(".experience-button", {
        autoAlpha: 0,
        x: -40,
      });
      // Reveal the container only after preparation
      gsap.set(panelRef.current, {
        autoAlpha: 1,
      });
      // Create a single animation timeline
      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });
      // Heading animation
      timeline.to(".showroom-heading", {
        autoAlpha: 1,
        x: 0,
        duration: 0.8,
        clearProps: "transform",
      });
      // Staggered button entrance
      timeline.to(
        ".experience-button",
        {
          autoAlpha: 1,
          x: 0,
          duration: 0.9,
          stagger: 0.12,
          clearProps: "transform",
        },
        "-=0.5"
      );
    }, panelRef);
    return () => context.revert();
  }, [visible]);
  return (
    <div
      ref={panelRef}
      className="w-full max-w-[390px]"
      style={{
        opacity: 0,
        visibility: "hidden",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      {/* Panel heading */}
      <div className="showroom-heading mb-7 border-l-2 border-red-600 pl-5">
        <p className="text-[9px] tracking-[0.35em] text-zinc-400">
          SELECT YOUR EXPERIENCE
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight">
          BUILD YOUR LEGACY.
        </h2>
      </div>
      {/* Vertical navigation */}
      <div className="flex flex-col gap-3">
        {experiences.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              disabled={!visible}
              onClick={() => onSelect(item.title)}
              className="
                experience-button group relative
                flex w-full items-center gap-4
                overflow-hidden rounded-md
                border border-white/15
                bg-gradient-to-br
                from-zinc-900/90 to-black/80
                px-4 py-4 text-left
                backdrop-blur-xl
                transition-[background-color,border-color,box-shadow,translate,scale]
                duration-300
                hover:translate-x-2
                hover:border-red-500/70
                hover:shadow-[0_0_30px_rgba(220,38,38,0.15)]
                active:scale-[0.97]
                focus-visible:outline-2
                focus-visible:outline-red-500
              "
            >
              {/* Metallic reflection */}
              <div
                className="
                  pointer-events-none absolute inset-0
                  bg-gradient-to-r from-transparent
                  via-white/[0.06] to-transparent
                  -translate-x-full
                  transition-transform duration-700
                  group-hover:translate-x-full
                "
              />
              {/* Illuminated left edge */}
              <div
                className="
                  pointer-events-none absolute
                  left-0 top-0 h-full w-[2px]
                  bg-red-600 opacity-0
                  transition-opacity duration-300
                  group-hover:opacity-100
                "
              />
              {/* Automotive icon */}
              <div
                className="
                  flex h-12 w-12 shrink-0
                  items-center justify-center
                  rounded-md border border-white/10
                  bg-white/[0.04]
                  text-zinc-400
                  transition-all duration-300
                  group-hover:border-red-500/30
                  group-hover:bg-red-950/40
                  group-hover:text-red-500
                "
              >
                <Icon size={23} strokeWidth={1.5} />
              </div>
              {/* Button content */}
              <div className="relative flex-1">
                <p className="text-[9px] tracking-widest text-zinc-500">
                  {item.id}
                </p>
                <h3 className="mt-1 text-xs font-bold tracking-[0.16em] text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-[11px] text-zinc-400">
                  {item.description}
                </p>
              </div>
              {/* Animated arrow */}
              <ArrowUpRight
                size={17}
                className="
                  text-zinc-500
                  transition-all duration-300
                  group-hover:-translate-y-1
                  group-hover:translate-x-1
                  group-hover:text-red-500
                "
              />
            </button>
          );
        })}
      </div>
      {/* Panel footer */}
      <div className="showroom-heading mt-7 flex items-center justify-center gap-3">
        <div className="h-px w-6 bg-red-600/70" />
        <p className="text-[8px] tracking-[0.25em] text-zinc-500">
          ENGINEERED FOR INDIVIDUALITY
        </p>
        <div className="h-px w-6 bg-red-600/70" />
      </div>
    </div>
  );
}
