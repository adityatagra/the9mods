
"use client";

import {
  Text,
  RoundedBox,
} from "@react-three/drei";

const COMPANY_NAME = "the9mods";
const LETTER_DEPTH = 0.055;
const LETTER_LAYERS = 10;

export default function PremiumBranding() {
  return (
    <group position={[0, 3.1, -7.35]}>

      {/* RED BACKLIGHT */}

      <RoundedBox
        args={[4.65, 1.65, 0.05]}
        radius={0.045}
        smoothness={4}
        position={[0, 0, -0.15]}
      >
        <meshStandardMaterial
          color="#ff1028"
          emissive="#ff1028"
          emissiveIntensity={2.2}
          toneMapped={false}
        />
      </RoundedBox>

      {/* DARK MOUNTING FRAME */}

      <RoundedBox
        args={[4.55, 1.55, 0.12]}
        radius={0.04}
        smoothness={4}
        position={[0, 0, -0.06]}
      >
        <meshStandardMaterial
          color="#14171c"
          metalness={0.75}
          roughness={0.25}
        />
      </RoundedBox>

      {/* PREMIUM SMOKED GLASS */}

      <RoundedBox
        args={[4.45, 1.45, 0.045]}
        radius={0.025}
        smoothness={4}
        position={[0, 0, 0.035]}
      >
        <meshPhysicalMaterial
          color="#75818d"
          metalness={0}
          roughness={0.12}
          transmission={0.65}
          thickness={0.045}
          ior={1.5}
          clearcoat={1}
          clearcoatRoughness={0.08}
          envMapIntensity={1.5}
        />
      </RoundedBox>

      {/* METALLIC MOUNTING BOLTS */}

      {[
        [-2.08, 0.59],
        [2.08, 0.59],
        [-2.08, -0.59],
        [2.08, -0.59],
      ].map(([x, y], index) => (
        <mesh
          key={index}
          position={[x, y, 0.075]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <cylinderGeometry
            args={[0.045, 0.045, 0.045, 32]}
          />

          <meshStandardMaterial
            color="#b8bec5"
            metalness={0.95}
            roughness={0.2}
          />
        </mesh>
      ))}

      {/* LAYERED DIMENSIONAL LETTERING */}

      {Array.from(
        { length: LETTER_LAYERS },
        (_, index) => (
          <Text
            key={index}
            position={[
              0,
              0.15,
              0.075 +
                (index / (LETTER_LAYERS - 1)) *
                  LETTER_DEPTH,
            ]}
            fontSize={0.38}
            letterSpacing={0.065}
            anchorX="center"
            anchorY="middle"
          >
            {COMPANY_NAME}

            <meshStandardMaterial
              color="#737c86"
              metalness={0.95}
              roughness={0.25}
            />
          </Text>
        )
      )}

      {/* POLISHED CHROME LETTER FACES */}

      <Text
        position={[0, 0.15, 0.132]}
        fontSize={0.38}
        letterSpacing={0.065}
        anchorX="center"
        anchorY="middle"
      >
        {COMPANY_NAME}

        <meshStandardMaterial
          color="#e1e5eb"
          metalness={0.85}
          roughness={0.18}
          emissive="#b8c4d4"
          emissiveIntensity={0.15}
        />
      </Text>

      {/* RED SIGNATURE LINE */}

      <mesh position={[0, -0.14, 0.075]}>
        <boxGeometry args={[1.1, 0.018, 0.012]} />

        <meshStandardMaterial
          color="#ff1028"
          emissive="#ff1028"
          emissiveIntensity={2}
          toneMapped={false}
        />
      </mesh>

      {/* COMPANY SUBTITLE */}

      <Text
        position={[0, -0.36, 0.075]}
        fontSize={0.12}
        letterSpacing={0.22}
        anchorX="center"
        anchorY="middle"
      >
        CUSTOMIZATION LAB

        <meshStandardMaterial
          color="#d0d5dc"
          metalness={0.4}
          roughness={0.3}
          emissive="#ffffff"
          emissiveIntensity={0.2}
        />
      </Text>

      {/* RED WALL LIGHTING */}

      <pointLight
        position={[-1.8, 0, -0.2]}
        color="#ff1028"
        intensity={3}
        distance={2}
        decay={2}
      />

      <pointLight
        position={[1.8, 0, -0.2]}
        color="#ff1028"
        intensity={3}
        distance={2}
        decay={2}
      />

    </group>
  );
}
