
"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";

const PARTICLE_COUNT = 1800;
const DEPTH = 160;

function SpeedParticles() {
  const linesRef = useRef<THREE.LineSegments>(null);
  const speed = useRef(12);

  const { positions, colors, particles } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 6);
    const colors = new Float32Array(PARTICLE_COUNT * 6);

    const palette = [
      new THREE.Color("#00d9ff"),
      new THREE.Color("#7c3aed"),
      new THREE.Color("#ff0055"),
      new THREE.Color("#ff8800"),
      new THREE.Color("#ffffff"),
    ];

    const particles = Array.from(
      { length: PARTICLE_COUNT },
      (_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const radius = 1.5 + Math.random() * 18;

        const color = palette[i % palette.length];

        for (let j = 0; j < 2; j++) {
          const index = i * 6 + j * 3;

          colors[index] = color.r * 2.5;
          colors[index + 1] = color.g * 2.5;
          colors[index + 2] = color.b * 2.5;
        }

        return {
          x: Math.cos(angle) * radius,
          y: Math.sin(angle) * radius,
          z: -Math.random() * DEPTH,
        };
      }
    );

    return { positions, colors, particles };
  }, []);

  useFrame((_, delta) => {
    if (!linesRef.current) return;

    const dt = Math.min(delta, 0.05);

    // Gradually increase the travelling speed
    speed.current = Math.min(
      speed.current + dt * 100,
      180
    );

    const trailLength = 0.5 + speed.current * 0.035;

    particles.forEach((particle, i) => {
      particle.z += speed.current * dt;

      if (particle.z > 3) {
        particle.z = -DEPTH;
      }

      const index = i * 6;

      // Starting point of each light trail
      positions[index] = particle.x;
      positions[index + 1] = particle.y;
      positions[index + 2] = particle.z;

      // Ending point of each light trail
      positions[index + 3] = particle.x;
      positions[index + 4] = particle.y;
      positions[index + 5] =
        particle.z - trailLength;
    });

    linesRef.current.geometry.attributes.position.needsUpdate =
      true;
  });

  return (
    <lineSegments ref={linesRef} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />

        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>

      <lineBasicMaterial
        vertexColors
        transparent
        opacity={0.9}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        toneMapped={false}
      />
    </lineSegments>
  );
}

export default function SpeedTunnel() {
  return (
    <div className="absolute inset-0 bg-black">
      <Canvas
        camera={{
          position: [0, 0, 5],
          fov: 75,
          near: 0.1,
          far: 200,
        }}
        dpr={[1, 1.5]}
        gl={{
          antialias: false,
          powerPreference: "high-performance",
        }}
      >
        <color attach="background" args={["#020005"]} />

        <SpeedParticles />

        <EffectComposer multisampling={0}>
          <Bloom
            intensity={1.8}
            luminanceThreshold={0.15}
            luminanceSmoothing={0.5}
            mipmapBlur
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
