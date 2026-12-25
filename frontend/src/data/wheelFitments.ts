export type Vector3Tuple = [number, number, number];

export interface WheelMount {
  id: string;
  groupName: string;
  position: Vector3Tuple;
  rotation: Vector3Tuple;
  factoryMeshes: string[];
}

export interface WheelFitment {
  vehicleId: string;
  modelPath: string;
  diameter: number;
  width: number;
  wheels: WheelMount[];
}

function factoryMeshes(wheel: string): string[] {
  return [
    `${wheel}_alu_int.1_0`,
    `${wheel}_cons_radio.0_0`,
    `${wheel}_seatbelt_alu.0_0`,
    `${wheel}_seatbelt_holder_part.0_0`,
  ];
}

export const WHEEL_FITMENTS: WheelFitment[] = [
  {
    vehicleId: "volkswagen-virtus",

    modelPath:
      "/assets/models/volkswagen-virtus/volkswagen-virtus.glb",

    diameter: 0.46135,
    width: 0.164658,

    wheels: [
      {
        id: "front-right",
        groupName: "wheel1",

        position: [-0.786273, 0.331908, 1.392555],

        rotation: [0, -Math.PI / 2, 0],

        factoryMeshes: factoryMeshes("wheel1"),
      },
      {
        id: "front-left",
        groupName: "wheel2",

        position: [0.78093, 0.331908, 1.392555],

        rotation: [0, Math.PI / 2, 0],

        factoryMeshes: factoryMeshes("wheel2"),
      },
      {
        id: "rear-right",
        groupName: "wheel3",

       position: [-0.786273, 0.331909, -1.245733],

        rotation: [0, -Math.PI / 2, 0],

        factoryMeshes: factoryMeshes("wheel3"),
      },
      {
        id: "rear-left",
        groupName: "wheel4",

      position: [0.780929, 0.331909, -1.245733],

        rotation: [0, Math.PI / 2, 0],

        factoryMeshes: factoryMeshes("wheel4"),
      },
    ],
  },
];

export function getWheelFitment(
  modelPath: string
): WheelFitment | null {
  return (
    WHEEL_FITMENTS.find(
      (fitment) => fitment.modelPath === modelPath
    ) ?? null
  );
}