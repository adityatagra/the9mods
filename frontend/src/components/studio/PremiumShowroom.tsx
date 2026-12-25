
"use client";

import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

const SHOWROOM_PATH =
  "/assets/showroom/premium-showroom-final.glb";

export default function PremiumShowroom() {

  const { scene } = useGLTF(SHOWROOM_PATH);

  const showroom = useMemo(() => {

    const clonedScene = scene.clone(true);

    const materialMap = new Map<
      THREE.Material,
      THREE.Material
    >();

    function prepareMaterial(
      material: THREE.Material
    ) {

      const existing = materialMap.get(material);

      if (existing) return existing;

      const cloned = material.clone();

      if (
        cloned instanceof THREE.MeshStandardMaterial
      ) {

        cloned.envMapIntensity = 0.8;

      }

      cloned.needsUpdate = true;

      materialMap.set(material, cloned);

      return cloned;

    }

    let meshCount = 0;

    let triangleCount = 0;

    clonedScene.traverse((object) => {

      if (!(object instanceof THREE.Mesh)) return;

      meshCount++;

      const geometry = object.geometry;

      triangleCount += geometry.index
        ? geometry.index.count / 3
        : geometry.attributes.position.count / 3;

      // Static showroom geometry
      object.castShadow = false;

      object.receiveShadow = true;

      if (Array.isArray(object.material)) {

        object.material =
          object.material.map(prepareMaterial);

      } else {

        object.material =
          prepareMaterial(object.material);

      }

    });

    console.log("PREMIUM SHOWROOM LOADED");

    console.log("Showroom meshes:", meshCount);

    console.log("Showroom triangles:", triangleCount);

    return clonedScene;

  }, [scene]);

  return (

    <primitive
      object={showroom}
      position={[0, 0, 0]}
      scale={1}
    />

  );

}
