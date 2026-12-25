
"use client";

import { motion, useReducedMotion } from "motion/react";

interface EngineButtonProps {
  onStart: () => void;
}

export default function EngineButton({
  onStart,
}: EngineButtonProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div className="relative flex flex-col items-center">

      {/* Ambient red illumination */}
      <motion.div
        className="pointer-events-none absolute top-0 h-64 w-64 rounded-full bg-red-600/20 blur-3xl"
        animate={{
          opacity: reducedMotion ? 0.4 : [0.3, 0.7, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: reducedMotion ? 0 : Infinity,
        }}
      />

      {/* Metallic outer ring */}
      <motion.button
        type="button"
        aria-label="Start engine"
        onClick={onStart}
        whileHover={{ scale: reducedMotion ? 1 : 1.05 }}
        whileTap={{ scale: reducedMotion ? 1 : 0.94 }}
        className="relative h-64 w-64 cursor-pointer rounded-full p-3"
        style={{
          background:
            "linear-gradient(145deg, #999, #222 30%, #666 50%, #111 80%, #555)",
          boxShadow:
            "0 20px 60px #000, 0 0 50px #ff003333",
        }}
      >

        {/* Illuminated inner ring */}
        <div
          className="h-full w-full rounded-full border-2 border-red-500 p-2"
          style={{
            boxShadow:
              "0 0 20px #ff003366, inset 0 0 15px #ff003344",
          }}
        >

          {/* Button surface */}
          <div
            className="flex h-full w-full flex-col items-center justify-center rounded-full border border-zinc-700"
            style={{
              background:
                "radial-gradient(circle at 40% 30%, #292929, #080808 80%)",
            }}
          >

            <div className="mb-5 h-1 w-8 rounded-full bg-red-500 shadow-[0_0_15px_red]" />

            <span className="text-xs tracking-[0.4em] text-zinc-300">
              ENGINE
            </span>

            <span className="my-2 text-4xl font-bold text-white">
              START
            </span>

            <span className="text-xs tracking-[0.5em] text-red-500">
              STOP
            </span>

          </div>
        </div>
      </motion.button>

      <motion.p
        className="mt-12 text-xs tracking-[0.5em] text-zinc-400"
        animate={{
          opacity: reducedMotion ? 1 : [0.4, 1, 0.4],
        }}
        transition={{
          duration: 2.5,
          repeat: reducedMotion ? 0 : Infinity,
        }}
      >
        PRESS TO IGNITE
      </motion.p>

    </div>
  );
}
