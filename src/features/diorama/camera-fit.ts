type FrustumExtent = {
  halfWidth: number;
  halfHeight: number;
};

/** How far the camera has turned around the diorama, in radians. */
export type OrbitAngles = {
  azimuth: number;
  elevation: number;
};

type PointerPosition = {
  /** -1 at the left edge of the screen, 1 at the right edge */
  x: number;
  /** -1 at the bottom edge of the screen, 1 at the top edge */
  y: number;
};

/**
 * Sizes an orthographic view so that the whole island stays visible at any aspect ratio.
 * Wide screens show more of the sky beside it; tall screens shrink it to fit the width.
 *
 * @param aspect - Viewport width divided by height
 * @param island - The half extents that must stay in view
 * @returns The half extents of the view
 * @throws If the aspect is not a positive number
 */
export function fitOrthographicFrustum(aspect: number, island: FrustumExtent): FrustumExtent {
  if (!(aspect > 0)) {
    throw new Error(`The viewport aspect must be positive, got ${aspect}.`);
  }
  const halfHeight = Math.max(island.halfHeight, island.halfWidth / aspect);
  return { halfWidth: halfHeight * aspect, halfHeight };
}

const clampUnit = (value: number) => Math.min(Math.max(value, -1), 1);
const degreesToRadians = (degrees: number) => (degrees * Math.PI) / 180;

/**
 * Turns the pointer position into a small orbit around the diorama.
 *
 * @param pointer - The pointer position on screen
 * @param maxDegrees - How far the camera turns at the edges of the screen
 * @returns The orbit angles, in radians
 */
export function orbitAngles(pointer: PointerPosition, maxDegrees: number): OrbitAngles {
  const maxRadians = degreesToRadians(maxDegrees);
  return {
    azimuth: clampUnit(pointer.x) * maxRadians,
    elevation: clampUnit(pointer.y) * maxRadians,
  };
}
