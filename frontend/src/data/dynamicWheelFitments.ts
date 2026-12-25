
import {
  getWheelFitment,
  type WheelFitment,
  type Vector3Tuple,
} from "./wheelFitments";

import { getTyreFitment } from "./tyreFitments";
import { getTyre } from "./tyreCatalogue";

export function getDynamicWheelFitment(
  modelPath: string,
  tyreId: string = "factory"
): WheelFitment | null {
  const originalFitment = getWheelFitment(modelPath);

  if (!originalFitment) return null;

  const tyre = getTyre(tyreId);

  // Preserve existing alloy positioning
  // when factory tyres are selected.
  if (!tyre.modelPath) {
    return originalFitment;
  }

  const tyreFitment = getTyreFitment(modelPath);

  if (!tyreFitment) {
    return originalFitment;
  }

  const wheels = originalFitment.wheels.map((wheel) => {
    const tyreMount = tyreFitment.wheels.find(
      (mount) => mount.id === wheel.id
    );

    if (!tyreMount) {
      return wheel;
    }

    const side = Math.sign(tyreMount.position[0]);

    const position: Vector3Tuple = [
      tyreMount.position[0] +
        side * tyreFitment.alloyOffset,
      tyreMount.position[1],
      tyreMount.position[2],
    ];

    return {
      ...wheel,
      position,
    };
  });

  return {
    ...originalFitment,
    wheels,
  };
}
