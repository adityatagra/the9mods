
import type { Vector3Tuple } from "./wheelFitments";

export interface TyreMount {
  id: string;
  groupName: string;
  position: Vector3Tuple;
  rotation: Vector3Tuple;
  factoryMeshes: string[];
}

export interface TyreFitment {
  vehicleId: string;
  modelPath: string;
  diameter: number;
  width: number;
  alloyOffset: number;
  wheels: TyreMount[];
}

function factoryTyreMeshes(wheel: string): string[] {
  return [
    `${wheel}_tyre2.5_0`,
    `${wheel}_tyre2.6_0`,
  ];
}

export const TYRE_FITMENTS: TyreFitment[] = [
  {
    vehicleId: "volkswagen-virtus",
    modelPath:
      "/assets/models/volkswagen-virtus/volkswagen-virtus.glb",

    diameter: 0.661548,
    width: 0.186132,
    alloyOffset: 0.008,

    wheels: [
      {
        id: "front-right",
        groupName: "wheel1",
        position: [-0.751770, 0.330524, 1.393527],
        rotation: [0, -Math.PI / 2, 0],
        factoryMeshes: factoryTyreMeshes("wheel1"),
      },
      {
        id: "front-left",
        groupName: "wheel2",
        position: [0.746427, 0.330524, 1.393527],
        rotation: [0, Math.PI / 2, 0],
        factoryMeshes: factoryTyreMeshes("wheel2"),
      },
      {
        id: "rear-right",
        groupName: "wheel3",
        position: [-0.751770, 0.330525, -1.244761],
        rotation: [0, -Math.PI / 2, 0],
        factoryMeshes: factoryTyreMeshes("wheel3"),
      },
      {
        id: "rear-left",
        groupName: "wheel4",
        position: [0.746427, 0.330525, -1.244761],
        rotation: [0, Math.PI / 2, 0],
        factoryMeshes: factoryTyreMeshes("wheel4"),
      },
    ],
  },
];

export function getTyreFitment(
  modelPath: string
): TyreFitment | null {
  return (
    TYRE_FITMENTS.find(
      (fitment) => fitment.modelPath === modelPath
    ) ?? null
  );
}
