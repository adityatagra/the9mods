
"use client";

import { useState } from "react";
import CinematicIntro from "@/components/cinematic/CinematicIntro";

export default function Home() {
  const [showIgnition, setShowIgnition] = useState(true);

  function handleIgnitionComplete() {
    setShowIgnition(false);
  }

  return (
    <>
      {/* Cinematic Introduction */}
      {showIgnition && (
        <CinematicIntro
          onComplete={handleIgnitionComplete}
        />
      )}

      {/* Main Homepage */}
      <main className="min-h-screen bg-black text-white">

        {/* Navigation Bar */}
        <nav className="flex items-center justify-between px-10 py-6 border-b border-zinc-800">

          <h1 className="text-2xl font-bold tracking-widest">
            the9<span className="text-red-500">mods</span>
          </h1>

          <div className="hidden md:flex gap-8 text-gray-300">
            <span>Home</span>
            <span>Customize</span>
            <span>Performance</span>
            <span>Marketplace</span>
          </div>

          <button className="bg-red-600 px-6 py-3 rounded-lg hover:bg-red-700">
            Login
          </button>

        </nav>

        {/* Hero Section */}
       <section
  className="relative flex flex-col items-center justify-center min-h-[85vh] px-6 text-center bg-cover bg-center"
  style={{
    backgroundImage:
      "linear-gradient(to bottom, rgba(0,0,0,0.25), rgba(0,0,0,0.85)), url('/assets/cinematic/bmw-hero.webp')",
  }}
>
          <p className="text-red-500 tracking-widest mb-5">
            THE FUTURE OF CAR CUSTOMIZATION
          </p>

          <h2 className="text-5xl md:text-7xl font-bold">
            Your Car.
            <br />
            <span className="text-red-500">Your Vision.</span>
          </h2>

          <p className="text-gray-400 text-lg mt-6 max-w-2xl">
            Visualize modifications, explore performance upgrades
            and transform your car with artificial intelligence.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-10">

            <button className="bg-red-600 px-8 py-4 rounded-lg font-semibold hover:bg-red-700 transition">
              Customize My Car
            </button>

            <button className="border border-gray-600 px-8 py-4 rounded-lg hover:bg-zinc-900 transition">
              Explore Performance
            </button>

          </div>

        </section>

      </main>
    </>
  );
}
