
"use client";

import {
  useState,
  useEffect,
  useCallback,
} from "react";

import {

  type GraphicsQuality,

  DEFAULT_GRAPHICS_QUALITY,

  GRAPHICS_PRESETS,

} from "@/data/graphicsPresets";

const STORAGE_KEY = "automotive-ai-graphics-quality";

function isValidQuality(
  value: unknown
): value is GraphicsQuality {

  return (
    value === "performance" ||
    value === "balanced" ||
    value === "ultra"
  );

}

export default function useGraphicsQuality() {

  const [quality, setQualityState] =
    useState<GraphicsQuality>(
      DEFAULT_GRAPHICS_QUALITY
    );

  const [initialized, setInitialized] =
    useState(false);

  // ==========================================
  // RESTORE SAVED USER PREFERENCE
  // ==========================================

  useEffect(() => {

    try {

      const savedQuality =
        localStorage.getItem(STORAGE_KEY);

      if (isValidQuality(savedQuality)) {

        setQualityState(savedQuality);

      } else {

        const compactScreen =
          window.matchMedia(
            "(max-width: 767px)"
          ).matches;

        setQualityState(
          compactScreen
            ? "performance"
            : "balanced"
        );

      }

    } catch {

      setQualityState(
        DEFAULT_GRAPHICS_QUALITY
      );

    } finally {

      setInitialized(true);

    }

  }, []);

  // ==========================================
  // UPDATE GRAPHICS QUALITY
  // ==========================================

  const setQuality = useCallback(
    (nextQuality: GraphicsQuality) => {

      if (!isValidQuality(nextQuality)) return;

      setQualityState(nextQuality);

      try {

        localStorage.setItem(
          STORAGE_KEY,
          nextQuality
        );

      } catch {

        // Graphics settings still work
        // when local storage is unavailable.

      }

    },
    []
  );

  return {

    quality,

    setQuality,

    initialized,

    preset: GRAPHICS_PRESETS[quality],

  };

}
