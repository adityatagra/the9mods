
"use client";

import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import gsap from "gsap";

import {
  CAMERA_PRESETS,
  type CameraPresetId,
} from "@/data/cameraPresets";

interface CameraControllerProps {
  presetId: CameraPresetId;
  transitionVersion: number;
}

export default function CameraController({
  presetId,
  transitionVersion,
}: CameraControllerProps) {
  const camera = useThree((state) => state.camera);

  const controls = useThree(
    (state) => state.controls
  ) as OrbitControlsImpl | null;

  useEffect(() => {
    if (!controls) return;

    if (!(camera instanceof THREE.PerspectiveCamera)) {
      return;
    }

    const preset = CAMERA_PRESETS[presetId];

    // CURRENT CAMERA POSITION

    const startTarget = controls.target.clone();

    const startOffset = camera.position
      .clone()
      .sub(startTarget);

    const startSpherical =
      new THREE.Spherical().setFromVector3(
        startOffset
      );

    // DESTINATION CAMERA POSITION

    const endTarget = new THREE.Vector3(
      ...preset.target
    );

    const endPosition = new THREE.Vector3(
      ...preset.position
    );

    const endOffset = endPosition
      .clone()
      .sub(endTarget);

    const endSpherical =
      new THREE.Spherical().setFromVector3(
        endOffset
      );

    // SHORTEST ROTATION PATH

    const angleDifference =
      endSpherical.theta - startSpherical.theta;

    const shortestAngle = Math.atan2(
      Math.sin(angleDifference),
      Math.cos(angleDifference)
    );

    const destinationTheta =
      startSpherical.theta + shortestAngle;

    // SAVE EXISTING CONTROL SETTINGS

    const previousEnabled = controls.enabled;
    const previousDamping = controls.enableDamping;

    controls.enabled = false;
    controls.enableDamping = false;

    // CAMERA LIMITS FOR SPECIAL VIEWS

    controls.minDistance =
      presetId === "wheel" ? 1.8 : 3.5;

    controls.maxDistance = 7.8;

    controls.minPolarAngle = Math.PI / 6;

    controls.maxPolarAngle = Math.PI / 2.01;

    // ANIMATION STATE

    const animation = {
      radius: startSpherical.radius,
      phi: startSpherical.phi,
      theta: startSpherical.theta,

      targetX: startTarget.x,
      targetY: startTarget.y,
      targetZ: startTarget.z,

      fov: camera.fov,
    };

    const spherical = new THREE.Spherical();

    const offset = new THREE.Vector3();

    // SMOOTH CINEMATIC TRANSITION

    const tween = gsap.to(animation, {
      radius: endSpherical.radius,

      phi: endSpherical.phi,

      theta: destinationTheta,

      targetX: endTarget.x,
      targetY: endTarget.y,
      targetZ: endTarget.z,

      fov: preset.fov,

      duration: preset.duration,

      ease: "power2.inOut",

      onUpdate: () => {
        spherical.set(
          animation.radius,
          animation.phi,
          animation.theta
        );

        offset.setFromSpherical(spherical);

        controls.target.set(
          animation.targetX,
          animation.targetY,
          animation.targetZ
        );

        camera.position
          .copy(controls.target)
          .add(offset);

        camera.fov = animation.fov;

        camera.updateProjectionMatrix();

        camera.lookAt(controls.target);
      },

      onComplete: () => {
        controls.enabled = previousEnabled;
        controls.enableDamping = previousDamping;

        controls.update();
      },
    });

    // CANCEL OLD TRANSITIONS

    return () => {
      tween.kill();

      controls.enabled = previousEnabled;
      controls.enableDamping = previousDamping;
    };

  }, [
    camera,
    controls,
    presetId,
    transitionVersion,
  ]);

  return null;
}
