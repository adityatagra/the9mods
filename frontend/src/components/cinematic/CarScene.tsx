
"use client";

import { Canvas } from "@react-three/fiber";
import { MeshReflectorMaterial } from "@react-three/drei";
import {
  EffectComposer,
  Bloom,
} from "@react-three/postprocessing";

function Garage() {
  return (
    <>
      {/* Environment */}
      <color attach="background" args={["#030305"]} />
      <fog attach="fog" args={["#030305", 12, 35]} />

      {/* Ambient lighting */}
      <ambientLight intensity={0.3} />

      <directionalLight
        position={[0, 8, 5]}
        intensity={2}
        color="#ffffff"
      />

      {/* Red side lighting */}
      <pointLight
        position={[-5, 2, 0]}
        intensity={35}
        color="#ff0022"
        distance={15}
      />

      <pointLight
        position={[5, 2, 0]}
        intensity={35}
        color="#ff0022"
        distance={15}
      />

      {/* Reflective garage floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.02, 0]}
      >
        <planeGeometry args={[50, 50]} />

        <MeshReflectorMaterial
          color="#151518"
          blur={[300, 100]}
          resolution={512}
          mixBlur={1}
          mixStrength={3}
          roughness={0.35}
          metalness={0.65}
          mirror={0.5}
        />
      </mesh>

      {/* Back wall */}
      <mesh position={[0, 4, -10]}>
        <boxGeometry args={[20, 8, 0.4]} />
        <meshStandardMaterial
          color="#101014"
          roughness={0.8}
          metalness={0.3}
        />
      </mesh>

      {/* Left wall */}
      <mesh position={[-10, 4, 0]}>
        <boxGeometry args={[0.4, 8, 20]} />
        <meshStandardMaterial color="#111115" />
      </mesh>

      {/* Right wall */}
      <mesh position={[10, 4, 0]}>
        <boxGeometry args={[0.4, 8, 20]} />
        <meshStandardMaterial color="#111115" />
      </mesh>

      {/* Ceiling light strips */}
      {[-6, -3, 0, 3, 6].map((x) => (
        <mesh key={x} position={[x, 5, -2]}>
          <boxGeometry args={[0.12, 0.08, 14]} />

          <meshStandardMaterial
            color="#ffffff"
            emissive="#ffffff"
            emissiveIntensity={3}
            toneMapped={false}
          />
        </mesh>
      ))}

      {/* Red vertical light strips */}
      {[-7, -4, 4, 7].map((x) => (
        <mesh key={x} position={[x, 2.5, -9.7]}>
          <boxGeometry args={[0.08, 5, 0.08]} />

          <meshStandardMaterial
            color="#ff0022"
            emissive="#ff0022"
            emissiveIntensity={5}
            toneMapped={false}
          />
        </mesh>
      ))}

      {/* Raised vehicle platform */}
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[3.4, 3.6, 0.16, 64]} />

        <meshStandardMaterial
          color="#17171b"
          metalness={0.8}
          roughness={0.3}
        />
      </mesh>

      {/* Illuminated platform ring */}
      <mesh
        position={[0, 0.18, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[3.4, 0.025, 12, 128]} />

        <meshStandardMaterial
          color="#ff0022"
          emissive="#ff0022"
          emissiveIntensity={4}
          toneMapped={false}
        />
      </mesh>
    </>
  );
}

export default function CarScene() {
  return (
    <div className="absolute inset-0 bg-black">
      <Canvas
        camera={{
          position: [0, 2.4, 9],
          fov: 55,
          near: 0.1,
          far: 100,
        }}
        dpr={[1, 1.5]}
        gl={{
          antialias: false,
          powerPreference: "high-performance",
        }}
      >
        <Garage />

        <EffectComposer multisampling={0}>
          <Bloom
            intensity={1.4}
            luminanceThreshold={0.6}
            luminanceSmoothing={0.4}
            mipmapBlur
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
