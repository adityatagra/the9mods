"use client";

import { useLayoutEffect, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

import type { Alloy } from "@/data/alloyCatalogue";

import type {
  WheelFitment,
} from "@/data/wheelFitments";

interface AlloyModelProps {
  alloy: Alloy;
  fitment: WheelFitment;
  color: string;
  metallic: number;
  roughness: number;
}

export default function AlloyModel({
  alloy,
  fitment,
  color,
  metallic,
  roughness,
}: AlloyModelProps) {
  const { scene } = useGLTF(alloy.modelPath!);

  const { models, customizableMaterials } =
    useMemo(() => {
      const source = scene.clone(true);

      const materialMap = new Map<
        THREE.Material,
        THREE.Material
      >();

      const customizableMaterials:
        THREE.MeshStandardMaterial[] = [];

      function prepareMaterial(
        material: THREE.Material
      ) {
        const existing = materialMap.get(material);

        if (existing) return existing;

        const cloned = material.clone();

        const normalizedName = cloned.name.replace(
          /(?:\.\d+)+$/,
          ""
        );

        if (
          cloned instanceof THREE.MeshStandardMaterial &&
          normalizedName === alloy.materialName
        ) {
          customizableMaterials.push(cloned);
        }

        materialMap.set(material, cloned);

        return cloned;
      }

      source.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;

        object.castShadow = true;
        object.receiveShadow = true;

        object.material = Array.isArray(object.material)
          ? object.material.map(prepareMaterial)
          : prepareMaterial(object.material);
      });

      source.updateMatrixWorld(true);

      const bounds = new THREE.Box3().setFromObject(
        source
      );

      const center = bounds.getCenter(
        new THREE.Vector3()
      );

      const size = bounds.getSize(
        new THREE.Vector3()
      );

      const sourceDiameter = Math.max(
        size.x,
        size.y
      );

      const scale =
        fitment.diameter / sourceDiameter;

      const models = fitment.wheels.map((wheel) => {
        const mount = new THREE.Group();

        mount.name = `Aftermarket_${wheel.id}`;

        mount.position.set(...wheel.position);
        mount.rotation.set(...wheel.rotation);
        mount.scale.setScalar(scale);

        const centered = new THREE.Group();

        centered.position.copy(center).negate();

        const instance = source.clone(true);

        centered.add(instance);
        mount.add(centered);

        return mount;
      });

      console.log("Alloy loaded:", alloy.name);

      console.log("Alloy dimensions:", size.toArray());

      console.log(
        "Customizable alloy materials:",
        customizableMaterials.length
      );

      return {
        models,
        customizableMaterials,
      };
    }, [scene, alloy, fitment]);

  useLayoutEffect(() => {
    customizableMaterials.forEach((material) => {
      material.color.set(color);
      material.metalness = metallic;
      material.roughness = roughness;
      material.needsUpdate = true;
    });
  }, [
    color,
    metallic,
    roughness,
    customizableMaterials,
  ]);

  return (
    <group name="Aftermarket_Alloys">
      {models.map((model) => (
        <primitive
          key={model.name}
          object={model}
        />
      ))}
    </group>
  );
}