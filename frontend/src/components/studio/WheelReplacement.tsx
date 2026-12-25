
"use client";

import {
  Suspense,
  useLayoutEffect,
  useMemo,
} from "react";

import * as THREE from "three";

import AlloyModel from "./AlloyModel";

import {
  getAlloy,
  type Alloy,
} from "@/data/alloyCatalogue";

import type {
  WheelFitment,
} from "@/data/wheelFitments";

import {
  getDynamicWheelFitment,
} from "@/data/dynamicWheelFitments";

interface WheelReplacementProps {
  vehicleModel: THREE.Object3D;
  modelPath: string;
  alloyId: string;
  tyreId?: string;
  color: string;
  metallic: number;
  roughness: number;
}

interface ActiveReplacementProps {
  vehicleModel: THREE.Object3D;
  alloy: Alloy;
  fitment: WheelFitment;
  color: string;
  metallic: number;
  roughness: number;
}

function normalizeName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function ActiveReplacement({
  vehicleModel,
  alloy,
  fitment,
  color,
  metallic,
  roughness,
}: ActiveReplacementProps) {
  const { factoryObjects, missingMeshes } =
    useMemo(() => {
      const objects: THREE.Object3D[] = [];
      const missing: string[] = [];

      const meshMap = new Map<
        string,
        THREE.Object3D[]
      >();

      vehicleModel.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;

        const name = normalizeName(object.name);

        const matches = meshMap.get(name) ?? [];

        matches.push(object);

        meshMap.set(name, matches);
      });

      fitment.wheels.forEach((wheel) => {
        wheel.factoryMeshes.forEach((name) => {
          const matches = meshMap.get(
            normalizeName(name)
          );

          if (matches?.length === 1) {
            objects.push(matches[0]);
          } else {
            missing.push(name);
          }
        });
      });

      return {
        factoryObjects: objects,
        missingMeshes: missing,
      };
    }, [vehicleModel, fitment]);

  const expectedMeshCount =
    fitment.wheels.reduce(
      (total, wheel) =>
        total + wheel.factoryMeshes.length,
      0
    );

  const valid =
    missingMeshes.length === 0 &&
    new Set(factoryObjects).size ===
      expectedMeshCount;

  useLayoutEffect(() => {
    if (!valid) {
      console.warn(
        "Alloy replacement aborted.",
        missingMeshes
      );

      return;
    }

    const originalVisibility =
      factoryObjects.map(
        (object) => object.visible
      );

    factoryObjects.forEach((object) => {
      object.visible = false;
    });

    console.log(
      "Factory alloy meshes hidden:",
      factoryObjects.length
    );

    console.log(
      "Active aftermarket alloy:",
      alloy.name
    );

    return () => {
      factoryObjects.forEach((object, index) => {
        object.visible =
          originalVisibility[index];
      });
    };
  }, [
    factoryObjects,
    missingMeshes,
    valid,
    alloy.name,
  ]);

  if (!valid) return null;

  return (
    <AlloyModel
      alloy={alloy}
      fitment={fitment}
      color={color}
      metallic={metallic}
      roughness={roughness}
    />
  );
}

export default function WheelReplacement({
  vehicleModel,
  modelPath,
  alloyId,
  tyreId = "factory",
  color,
  metallic,
  roughness,
}: WheelReplacementProps) {
  const alloy = getAlloy(alloyId);

  const fitment = useMemo(
    () =>
      getDynamicWheelFitment(
        modelPath,
        tyreId
      ),
    [modelPath, tyreId]
  );

  if (!fitment || !alloy.modelPath) {
    return null;
  }

  return (
    <Suspense fallback={null}>
      <ActiveReplacement
        key={alloy.id}
        vehicleModel={vehicleModel}
        alloy={alloy}
        fitment={fitment}
        color={color}
        metallic={metallic}
        roughness={roughness}
      />
    </Suspense>
  );
}
