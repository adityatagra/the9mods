
"use client";

import {
  Suspense,
  useLayoutEffect,
  useMemo,
} from "react";

import * as THREE from "three";

import TyreModel from "./TyreModel";

import {
  getTyre,
  type Tyre,
} from "@/data/tyreCatalogue";

import {
  getTyreFitment,
  type TyreFitment,
} from "@/data/tyreFitments";

interface TyreReplacementProps {
  vehicleModel: THREE.Object3D;
  modelPath: string;
  tyreId: string;
}

interface ActiveReplacementProps {
  vehicleModel: THREE.Object3D;
  tyre: Tyre;
  fitment: TyreFitment;
}

function normalizeName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function ActiveReplacement({
  vehicleModel,
  tyre,
  fitment,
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
        "Tyre replacement aborted.",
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
      "Factory tyre meshes hidden:",
      factoryObjects.length
    );

    console.log(
      "Active aftermarket tyre:",
      tyre.name
    );

    return () => {
      factoryObjects.forEach((object, index) => {
        object.visible =
          originalVisibility[index];
      });

      console.log(
        "Factory tyre visibility restored."
      );
    };
  }, [
    factoryObjects,
    missingMeshes,
    valid,
    tyre.name,
  ]);

  if (!valid) return null;

  return (
    <TyreModel
      tyre={tyre}
      fitment={fitment}
    />
  );
}

export default function TyreReplacement({
  vehicleModel,
  modelPath,
  tyreId,
}: TyreReplacementProps) {
  const tyre = getTyre(tyreId);

  const fitment = getTyreFitment(modelPath);

  if (!fitment || !tyre.modelPath) {
    return null;
  }

  return (
    <Suspense fallback={null}>
      <ActiveReplacement
        key={tyre.id}
        vehicleModel={vehicleModel}
        tyre={tyre}
        fitment={fitment}
      />
    </Suspense>
  );
}
