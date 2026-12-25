"use client";

import { useMemo } from "react";
import * as THREE from "three";

import useCompressedGLTF from "@/hooks/useCompressedGLTF";

import type { Tyre } from "@/data/tyreCatalogue";
import type { TyreFitment } from "@/data/tyreFitments";

interface TyreModelProps {
  tyre: Tyre;
  fitment: TyreFitment;
}

export default function TyreModel({
  tyre,
  fitment,
}: TyreModelProps) {
  const { scene } = useCompressedGLTF(tyre.modelPath!);

  const models = useMemo(() => {
    const source = scene.clone(true);

    source.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;

      object.castShadow = true;
      object.receiveShadow = true;
    });

    source.updateMatrixWorld(true);

    const bounds = new THREE.Box3().setFromObject(
      source,
      true
    );

    const center = bounds.getCenter(
      new THREE.Vector3()
    );

    const size = bounds.getSize(
      new THREE.Vector3()
    );

    const sourceDiameter = Math.max(size.x, size.y);

    if (
      !Number.isFinite(sourceDiameter) ||
      sourceDiameter <= 0 ||
      !Number.isFinite(size.z) ||
      size.z <= 0
    ) {
      throw new Error("Invalid tyre model dimensions.");
    }

    const radialScale =
      fitment.diameter / sourceDiameter;

    const axialScale =
      fitment.width / size.z;

    const instances = fitment.wheels.map((wheel) => {
      const mount = new THREE.Group();

      mount.name = `Aftermarket_Tyre_${wheel.id}`;

      mount.position.set(...wheel.position);
      mount.rotation.set(...wheel.rotation);

      mount.scale.set(
        radialScale,
        radialScale,
        axialScale
      );

      const centered = new THREE.Group();

      centered.position.copy(center).negate();
      centered.add(source.clone(true));

      mount.add(centered);

      return mount;
    });

    console.log("Tyre loaded:", tyre.name);
    console.log("Tyre asset:", tyre.modelPath);
    console.log("Tyre dimensions:", size.toArray());
    console.log("Tyre radial scale:", radialScale);
    console.log("Tyre axial scale:", axialScale);
    console.log("Tyres mounted:", instances.length);

    return instances;
  }, [scene, tyre, fitment]);

  return (
    <group name="Aftermarket_Tyres">
      {models.map((model) => (
        <primitive
          key={model.name}
          object={model}
        />
      ))}
    </group>
  );
}
