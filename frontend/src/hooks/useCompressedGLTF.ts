"use client";

import { useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { KTX2Loader } from "three-stdlib";
import type { WebGLRenderer } from "three";

const loaders = new WeakMap<WebGLRenderer, KTX2Loader>();

function getKTX2Loader(renderer: WebGLRenderer) {
  const existing = loaders.get(renderer);

  if (existing) return existing;

  const loader = new KTX2Loader()
    .setTranscoderPath("/decoders/basis/")
    .setWorkerLimit(2)
    .detectSupport(renderer);

  loaders.set(renderer, loader);

  return loader;
}

export default function useCompressedGLTF(path: string) {
  const renderer = useThree((state) => state.gl);

  return useGLTF(
    path,
    false,
    true,
    (loader) => {
      loader.setKTX2Loader(getKTX2Loader(renderer));
    }
  );
}
