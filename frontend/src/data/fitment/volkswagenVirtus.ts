
export type WheelPosition =
  | "front-right"
  | "front-left"
  | "rear-right"
  | "rear-left";

export type Vector3Tuple = [
  number,
  number,
  number
];

export interface WheelMount {
  id: WheelPosition;
  groupName: string;
  position: Vector3Tuple;
  outwardDirection: Vector3Tuple;
  rotation: Vector3Tuple;
  alloyMeshes: string[];
  tyreMeshes: string[];
  inspectionMeshes: string[];
}

function createWheelMount(
  id: WheelPosition,
  groupName: string,
  position: Vector3Tuple,
  side: -1 | 1,
  front: boolean
): WheelMount {
  return {
    id,
    groupName,
    position,

    outwardDirection: [side, 0, 0],

    // Replacement alloy faces +Z by default.
    rotation: [
      0,
      side * Math.PI / 2,
      0
    ],

    alloyMeshes: [
      `${groupName}_alu_int.1_0`,
      `${groupName}_cons_radio.0_0`,
      `${groupName}_seatbelt_alu.0_0`,
      `${groupName}_seatbelt_holder_part.0_0`,
    ],

    tyreMeshes: [
      `${groupName}_tyre2.5_0`,
      `${groupName}_tyre2.6_0`,
    ],

    inspectionMeshes: [
      `${groupName}_rear_disc.1_0`,
      ...(front
        ? [`${groupName}_tyre2.7_0`]
        : []),
    ],
  };
}

export const VIRTUS_WHEEL_FITMENT = {
  vehicleId: "volkswagen-virtus",

  year: 2022,

  variant: "GT",

  coordinateSystem: "Y-up",

  frontDirection: [0, 0, 1] as Vector3Tuple,

  dimensions: {
    wheelbase: 2.638288,
    trackWidth: 1.498197,

    tyreDiameter: 0.661048,

    alloyOuterDiameter: 0.46135,

    alloyBarrelWidth: 0.164658,

    tyreWidth: 0.186132,

    hubHeight: 0.330524,
  },

  mounts: [
    createWheelMount(
      "front-right",
      "wheel1",
      [-0.751770, 0.330524, 1.393527],
      -1,
      true
    ),

    createWheelMount(
      "front-left",
      "wheel2",
      [0.746427, 0.330524, 1.393527],
      1,
      true
    ),

    createWheelMount(
      "rear-right",
      "wheel3",
      [-0.751770, 0.330525, -1.244761],
      -1,
      false
    ),

    createWheelMount(
      "rear-left",
      "wheel4",
      [0.746427, 0.330525, -1.244761],
      1,
      false
    ),
  ],
};
