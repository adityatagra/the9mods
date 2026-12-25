export type CameraPresetId =
  | "front"
  | "front-three-quarter"
  | "side"
  | "rear-three-quarter"
  | "rear"
  | "wheel"
  | "elevated"
  | "cinematic"
  | "showroom";
export interface CameraPreset {
  id: CameraPresetId;
  name: string;
  description: string;
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
  duration: number;
}
export const CAMERA_PRESETS: Record<
  CameraPresetId,
  CameraPreset
> = {
  front: {
    id: "front",
    name: "Front",
    description: "Direct front vehicle view",
    position: [0, 1.8, 6.5],
    target: [0, 0.9, 0],
    fov: 38,
    duration: 1.4,
  },
  "front-three-quarter": {
    id: "front-three-quarter",
    name: "Front 3/4",
    description: "Signature automotive angle",
    position: [4.5, 2.3, 5.2],
    target: [0, 1, 0],
    fov: 40,
    duration: 1.5,
  },
  side: {
    id: "side",
    name: "Side",
    description: "Complete side profile",
    position: [5.5, 1.25, 0],
    target: [0, 1.05, 0],
    fov: 30,
    duration: 1.5,
  },
  "rear-three-quarter": {
    id: "rear-three-quarter",
    name: "Rear 3/4",
    description: "Rear styling and body lines",
    position: [4.5, 2.3, -5.2],
    target: [0, 1, 0],
    fov: 40,
    duration: 1.5,
  },
  rear: {
    id: "rear",
    name: "Rear",
    description: "Direct rear vehicle view",
    position: [0, 1.8, -6.5],
    target: [0, 0.9, 0],
    fov: 38,
    duration: 1.4,
  },
  wheel: {
    id: "wheel",
    name: "Alloys",
    description: "Front alloy wheel close-up",
    position: [2.8, 0.85, 2.4],
    target: [0.85, 0.4, 1.4],
    fov: 32,
    duration: 1.6,
  },
  elevated: {
    id: "elevated",
    name: "Elevated",
    description: "Roof and body overview",
    position: [4, 4.1, 4],
    target: [0, 0.8, 0],
    fov: 42,
    duration: 1.6,
  },
  cinematic: {
    id: "cinematic",
    name: "Cinematic",
    description: "Dramatic low-angle view",
    position: [3.8, 0.9, 5.4],
    target: [0, 0.8, 0],
    fov: 35,
    duration: 1.8,
  },
  showroom: {
    id: "showroom",
    name: "Showroom",
    description: "Wide premium showroom view",
    position: [4.8, 2.5, 5.8],
    target: [0, 1, 0],
    fov: 55,
    duration: 1.8,
  },
};
export const DEFAULT_CAMERA_PRESET:
  CameraPresetId = "side";
export const CAMERA_PRESET_LIST =
  Object.values(CAMERA_PRESETS);
