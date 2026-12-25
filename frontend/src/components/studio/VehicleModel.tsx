"use client";

import { useLayoutEffect, useMemo } from "react";

import { useGLTF } from "@react-three/drei";

import * as THREE from "three";

import WheelReplacement from "./WheelReplacement";
import TyreReplacement from "./TyreReplacement";

// ==========================================

// VEHICLE MODEL PROPS

// ==========================================

interface VehicleModelProps {

  modelPath: string;

  paintMaterialNames: string[];

  // BODY PAINT

  color: string;

  metallic: number;

  roughness: number;

  clearcoat: number;

  // ALLOY CUSTOMIZATION

  alloyId?: string;
  tyreId?: string;

  alloyColor?: string;

  alloyMetallic?: number;

  alloyRoughness?: number;

}

// ==========================================

// CUSTOMIZABLE VEHICLE MODEL

// ==========================================

export default function VehicleModel({

  modelPath,

  paintMaterialNames,

  // BODY PAINT

  color,

  metallic,

  roughness,

  clearcoat,

  // FACTORY ALLOYS BY DEFAULT

  alloyId = "factory",
  tyreId = "factory",

  alloyColor = "#b8b8b8",

  alloyMetallic = 0.85,

  alloyRoughness = 0.25,

}: VehicleModelProps) {

  const { scene } = useGLTF(modelPath);

  // ==========================================

  // CLONE VEHICLE AND MATERIALS

  // ==========================================

  const { model, paintMaterials } = useMemo(() => {

    const clonedScene = scene.clone(true);

    const paintMaterials:

      THREE.MeshStandardMaterial[] = [];

    const materialMap = new Map<

      THREE.Material,

      THREE.Material

    >();

    const isPaintMaterial = (name: string) => {

      const normalizedName = name

        .toLowerCase()

        .replace(/(?:\.\d+)+$/, "");

      return paintMaterialNames.some(

        (paintName) =>

          normalizedName === paintName.toLowerCase()

      );

    };

    const cloneMaterial = (

      material: THREE.Material

    ) => {

      const existing = materialMap.get(material);

      if (existing) {

        return existing;

      }

      let cloned: THREE.Material;

      if (

        isPaintMaterial(material.name) &&

        material instanceof THREE.MeshStandardMaterial

      ) {

        if (

          material instanceof THREE.MeshPhysicalMaterial

        ) {

          cloned = material.clone();

        } else {

          const physical =

            new THREE.MeshPhysicalMaterial();

          THREE.MeshStandardMaterial.prototype.copy.call(

            physical,

            material

          );

          physical.defines = {

            STANDARD: "",

            PHYSICAL: "",

          };

          cloned = physical;

        }

        paintMaterials.push(

          cloned as THREE.MeshStandardMaterial

        );

      } else {

        cloned = material.clone();

      }

      materialMap.set(material, cloned);

      return cloned;

    };

    const wheelMeshes: string[] = [];

    clonedScene.traverse((object) => {

      if (!(object instanceof THREE.Mesh)) return;

      object.castShadow = true;

      object.receiveShadow = true;

      if (Array.isArray(object.material)) {

        object.material =

          object.material.map(cloneMaterial);

      } else {

        object.material =

          cloneMaterial(object.material);

      }

      if (/^wheel[1-4]/i.test(object.name)) {

        wheelMeshes.push(object.name);

      }

    });

    console.log(

      "Vehicle loaded:",

      modelPath

    );

    console.log(

      "Customizable paint materials:",

      paintMaterials.map(

        (material) => material.name

      )

    );

    console.log(

      "Detected wheel meshes:",

      wheelMeshes

    );

    if (paintMaterials.length === 0) {

      console.warn(

        "No matching paint materials found:",

        modelPath

      );

    }

    return {

      model: clonedScene,

      paintMaterials,

    };

  }, [

    scene,

    modelPath,

    paintMaterialNames,

  ]);

  // ==========================================

  // LIVE BODY PAINT CUSTOMIZATION

  // ==========================================

  useLayoutEffect(() => {

    paintMaterials.forEach((material) => {

      material.color.set(color);

      material.metalness = metallic;

      material.roughness = roughness;

      if (

        material instanceof THREE.MeshPhysicalMaterial

      ) {

        material.clearcoat = clearcoat;

        material.clearcoatRoughness = 0.2;

      }

      material.needsUpdate = true;

    });

  }, [

    color,

    metallic,

    roughness,

    clearcoat,

    paintMaterials,

  ]);

  // ==========================================

  // VEHICLE AND ALLOY REPLACEMENT ENGINE

  // ==========================================

  return (

    <group name="Customizable_Vehicle">

      {/* ORIGINAL VEHICLE */}

      <primitive object={model} />

      {/* AFTERMARKET ALLOY REPLACEMENT */}

      <WheelReplacement

        vehicleModel={model}

        modelPath={modelPath}

        alloyId={alloyId}
        tyreId={tyreId}

        color={alloyColor}

        metallic={alloyMetallic}

        roughness={alloyRoughness}

      />

      <TyreReplacement vehicleModel={model} modelPath={modelPath} tyreId={tyreId} />
    </group>

  );

}
