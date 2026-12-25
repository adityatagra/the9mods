"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import IgnitionSwitch3D from "./IgnitionSwitch3D";

interface CinematicIntroProps {
  onComplete: () => void;
}

export default function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const ignitionRef = useRef<HTMLDivElement>(null);
  const finishedRef = useRef(false);
  const startingRef = useRef(false);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(false);
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(false);
  const [videoSource, setVideoSource] = useState("");

  useEffect(() => {
    const width = window.innerWidth;
    const pixels = width * window.devicePixelRatio;
    if (width <= 768) {
      setVideoSource("/assets/video/bmw-cinematic-mobile.mp4");
    } else if (pixels >= 2560) {
      setVideoSource("/assets/video/bmw-cinematic-4k.mp4");
    } else {
      setVideoSource("/assets/video/bmw-cinematic-1080p.mp4");
    }
    const container = containerRef.current;
    const ignition = ignitionRef.current;
    return () => {
      gsap.killTweensOf(container);
      gsap.killTweensOf(ignition);
    };
  }, []);

  const startEngine = async () => {
    const video = videoRef.current;
    if (!video || started || !ready || startingRef.current || finishedRef.current) return;
    startingRef.current = true;
    try {
      video.muted = muted;
      video.currentTime = 0;
      await video.play();
      if (finishedRef.current) {
        video.pause();
        return;
      }
      setStarted(true);
      setError(false);
      gsap.to(ignitionRef.current, {
        opacity: 0,
        duration: 0.85,
        ease: "power2.inOut",
        overwrite: true,
      });
    } catch {
      if (!finishedRef.current) setError(true);
    } finally {
      startingRef.current = false;
    }
  };

  const finishIntro = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    videoRef.current?.pause();
    gsap.killTweensOf(ignitionRef.current);
    gsap.to(containerRef.current, {
      opacity: 0,
      duration: 0.65,
      ease: "power2.inOut",
      overwrite: true,
      onComplete: () => onComplete(),
    });
  };

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (videoRef.current) videoRef.current.muted = nextMuted;
  };

  return (
    <div ref={containerRef} className="fixed inset-0 z-[9999] overflow-hidden bg-black text-white">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/assets/video/bmw-opening.png')" }} />
      <video
        ref={videoRef}
        src={videoSource || undefined}
        poster="/assets/video/bmw-opening.png"
        preload="auto"
        playsInline
        muted={muted}
        onCanPlay={() => setReady(true)}
        onError={() => setError(true)}
        onEnded={finishIntro}
        onTimeUpdate={() => {
          const video = videoRef.current;
          if (video && video.duration > 0) setProgress((video.currentTime / video.duration) * 100);
        }}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${started ? "opacity-100" : "opacity-0"}`}
      />
      <div ref={ignitionRef} className={`absolute inset-0 flex flex-col items-center justify-center bg-black ${started ? "pointer-events-none" : ""}`}>
        <p className="mb-12 text-xs tracking-[0.5em] text-neutral-400">the9mods</p>

        <IgnitionSwitch3D disabled={!ready || started} onClick={startEngine} />

        <p className="mt-10 text-xs tracking-[0.3em] text-neutral-400">{ready ? "PRESS TO IGNITE" : "PREPARING YOUR EXPERIENCE"}</p>
        {error && <p className="mt-4 text-sm text-red-400">Playback unavailable. Retry or skip intro.</p>}
        <p className="absolute bottom-12 text-[10px] tracking-[0.5em] text-neutral-500">LUXURY MEETS PERFORMANCE</p>
      </div>
      <div className="absolute right-6 top-6 z-20 flex gap-3">
        <button onClick={toggleMute} className="rounded-full border border-white/20 bg-black/40 px-5 py-2 text-xs tracking-widest backdrop-blur-md hover:bg-white/10">{muted ? "UNMUTE" : "MUTE"}</button>
        <button onClick={finishIntro} className="rounded-full border border-white/20 bg-black/40 px-5 py-2 text-xs tracking-widest backdrop-blur-md hover:bg-white/10">SKIP INTRO</button>
      </div>
      {started && (
        <div className="absolute bottom-0 left-0 h-[2px] w-full bg-white/10">
          <div className="h-full bg-red-600" style={{ width: `${progress}%` }} />
        </div>
      )}
    </div>
  );
}
