
"use client";

import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

const SHOWROOM_PATH =
  "/assets/environments/futuristic-lab/futuristic-lab.glb";

export default function ShowroomModel() {
  const { scene } = useGLTF(SHOWROOM_PATH);

  const showroom = useMemo(() => {
    const model = scene.clone(true);

    const materials = new Map<
      THREE.Material,
      THREE.Material
    >();

    // ==========================================
    // PREMIUM ARCHITECTURAL MATERIALS
    // ==========================================

    function prepareMaterial(
      material: THREE.Material
    ) {
      const existing = materials.get(material);

      if (existing) return existing;

      const cloned = material.clone();

      if (
        cloned instanceof THREE.MeshStandardMaterial
      ) {
        const name = cloned.name.toLowerCase();

        cloned.envMapIntensity = 1.1;

        // PREMIUM TITANIUM WALLS

        if (name.includes("titanium")) {
          cloned.color.set("#393d45");
          cloned.metalness = 0.45;
          cloned.roughness = 0.42;
        }

        // BRUSHED METALLIC PANELS

        if (name.includes("gunmetal")) {
          cloned.color.set("#454950");
          cloned.metalness = 0.65;
          cloned.roughness = 0.32;
          cloned.envMapIntensity = 1.3;
        }

        // DARK STRUCTURAL ELEMENTS

        if (name.includes("carbon black")) {
          cloned.color.set("#202126");
          cloned.metalness = 0.25;
          cloned.roughness = 0.45;
        }

        // POLISHED GRAPHITE FLOOR

        if (name.includes("floor")) {
          cloned.color.set("#35383e");
          cloned.metalness = 0.35;
          cloned.roughness = 0.24;
          cloned.envMapIntensity = 1.2;
        }

        // PREMIUM DISPLAY PLATFORM

        if (name.includes("platform")) {
          cloned.color.set("#30343b");
          cloned.metalness = 0.45;
          cloned.roughness = 0.25;
          cloned.envMapIntensity = 1.4;
        }

        // WHITE INSPECTION LED LIGHTS

        if (name.includes("white led")) {
          cloned.emissive.set("#eaf2ff");
          cloned.emissiveIntensity = 3.5;
          cloned.toneMapped = false;
        }

        // RED AMBIENT LED LIGHTS

        if (name.includes("red led")) {
          cloned.emissive.set("#ff1028");
          cloned.emissiveIntensity = 3;
          cloned.toneMapped = false;
        }

        // BRANDING MATERIAL

        if (name.includes("branding")) {
          cloned.emissive.set("#ffffff");
          cloned.emissiveIntensity = 1.5;
        }

        cloned.needsUpdate = true;
      }

      materials.set(material, cloned);

      return cloned;
    }

    // ==========================================
    // PROCESS SHOWROOM OBJECTS
    // ==========================================

    model.traverse((object) => {

      // REMOVE ORIGINAL the9mods BRANDING

      const normalizedName = object.name
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");

      if (
        normalizedName.includes(
          "automotiveaibranding"
        )
      ) {
        object.visible = false;

        console.log(
          "Original branding hidden:",
          object.name
        );

        return;
      }

      // PROCESS ARCHITECTURAL MESHES

      if (!(object instanceof THREE.Mesh)) {
        return;
      }

      object.castShadow = false;
      object.receiveShadow = true;

      // APPLY PREMIUM MATERIALS

      if (Array.isArray(object.material)) {
        object.material =
          object.material.map(prepareMaterial);
      } else {
        object.material =
          prepareMaterial(object.material);
      }
    });

    console.log(
      "Premium Futuristic Showroom loaded"
    );

    return model;
  }, [scene]);

  // ==========================================
  // RENDER SHOWROOM
  // ==========================================

  return (
    <primitive
      object={showroom}
      position={[0, 0, 0]}
    />
  );
}

// ==========================================
// PRELOAD SHOWROOM ASSET
// ==========================================

useGLTF.preload(SHOWROOM_PATH);
