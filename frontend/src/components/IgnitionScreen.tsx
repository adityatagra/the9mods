
"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

interface IgnitionProps {
  onComplete: () => void;
}

export default function IgnitionScreen({
  onComplete,
}: IgnitionProps) {
  const [started, setStarted] = useState(false);
  const reducedMotion = useReducedMotion();

  function startEngine() {
    if (started) return;

    if (reducedMotion) {
      onComplete();
      return;
    }

    setStarted(true);
  }

  const colors = [
    "#ff1744",
    "#00bfff",
    "#a855f7",
    "#ff8800",
    "#00ffcc",
  ];

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-black text-white">

      {/* Ambient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#241018,black_65%)]" />

      {/* Ignition button */}
      {!started && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="relative z-10 flex flex-col items-center"
        >
          <p className="mb-12 text-xs tracking-[0.6em] text-gray-400">
            the9mods
          </p>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={startEngine}
            className="flex h-44 w-44 cursor-pointer flex-col items-center justify-center rounded-full border-2 border-red-500 bg-zinc-950 shadow-[0_0_60px_#ff174455]"
          >
            <span className="text-xs tracking-widest">
              ENGINE
            </span>

            <span className="my-2 text-3xl font-bold">
              START
            </span>

            <span className="text-xs tracking-widest text-red-500">
              STOP
            </span>
          </motion.button>

          <p className="mt-10 text-xs tracking-[0.4em] text-gray-500">
            CLICK TO START
          </p>
        </motion.div>
      )}

      {/* Cinematic colour explosion */}
      {started && (
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 1 }}
          animate={{ opacity: [1, 1, 0] }}
          transition={{ duration: 2.5 }}
          onAnimationComplete={onComplete}
        >
          {Array.from({ length: 100 }).map((_, i) => (
            <div
              key={i}
              className="absolute left-1/2 top-1/2 w-[100vmax]"
              style={{
                transform: `rotate(${i * 3.6}deg)`,
                transformOrigin: "left center",
              }}
            >
              <motion.div
                initial={{ x: 0, scaleX: 0, opacity: 0 }}
                animate={{
                  x: ["0%", "20%", "100%"],
                  scaleX: [0, 0.8, 2],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 1.6,
                  delay: (i % 10) * 0.04,
                  ease: "easeOut",
                }}
                style={{
                  height: i % 3 + 1,
                  backgroundColor: colors[i % colors.length],
                  boxShadow: `0 0 20px ${colors[i % colors.length]}`,
                  transformOrigin: "left center",
                }}
              />
            </div>
          ))}

          <motion.div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle, #a855f755, #00bfff22, transparent 70%)",
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [0, 2, 5],
              opacity: [0, 0.8, 0],
            }}
            transition={{ duration: 2 }}
          />
        </motion.div>
      )}

      {/* Skip introduction */}
      <button
        onClick={onComplete}
        className="absolute bottom-8 right-8 z-20 cursor-pointer text-sm text-gray-400 hover:text-white"
      >
        Skip intro →
      </button>

    </div>
  );
}
