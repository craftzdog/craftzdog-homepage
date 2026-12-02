type Point = { x: number; y: number; z: number };

type Bounds = { min: Point; max: Point };

/** How tall the hologram walls stand above the island's ground. */
export const WALL_HEIGHT_METERS = 8;

/** Where one wall stands: a plane of `width` × `height`, turned `rotationY` from facing +Z. */
export type WallPlacement = {
  center: Point;
  width: number;
  height: number;
  rotationY: number;
};

/** Both walls, and their top corners for framing the camera. */
export type WallPlacements = {
  left: WallPlacement;
  right: WallPlacement;
  topCorners: Array<Point>;
};

/**
 * Places the two walls on the island's far edges, as the camera sees it from the +X/+Z
 * side: the left wall along x = min facing +X, the right wall along z = min facing +Z.
 *
 * @param island - The island's bounding box
 * @param groundY - The height of the ground at the island's edges
 * @returns Both walls, and the walls' top corners for framing the camera
 */
export function wallPlacements(island: Bounds, groundY: number): WallPlacements {
  const centerY = groundY + WALL_HEIGHT_METERS / 2;
  const topY = groundY + WALL_HEIGHT_METERS;
  return {
    left: {
      center: { x: island.min.x, y: centerY, z: (island.min.z + island.max.z) / 2 },
      width: island.max.z - island.min.z,
      height: WALL_HEIGHT_METERS,
      rotationY: Math.PI / 2,
    },
    right: {
      center: { x: (island.min.x + island.max.x) / 2, y: centerY, z: island.min.z },
      width: island.max.x - island.min.x,
      height: WALL_HEIGHT_METERS,
      rotationY: 0,
    },
    topCorners: [
      { x: island.min.x, y: topY, z: island.max.z },
      { x: island.min.x, y: topY, z: island.min.z },
      { x: island.max.x, y: topY, z: island.min.z },
    ],
  };
}

const WALL_GRID_CELLS_ACROSS_ISLAND = 16;
const WALL_CELLS_PER_GRID_CELL = 3;
const GRID_SIZE_IN_ISLAND_WIDTHS = 3;
const GRID_FADE_END_SHARE = 0.95;

/** Where the hologram floor grid lies, and how it fades out. */
export type GroundGridPlacement = {
  center: Point;
  /** Width and depth of the square grid */
  size: number;
  /** Distance between lines: about three of the walls' grid cells, fitting the island exactly */
  cellSize: number;
  /** A point every line passes through: the island's far corner */
  lineOrigin: { x: number; z: number };
  /** Lines are fully visible within this distance of the centre */
  fadeStartDistance: number;
  /** Lines have faded out completely at this distance from the centre */
  fadeEndDistance: number;
};

/**
 * Lays the floor grid flat at the bottom of the island, with lines along all four of its edges.
 * It spreads well beyond the island, fading out before its edge.
 *
 * @param island - The island's bounding box
 */
export function groundGridPlacement(island: Bounds): GroundGridPlacement {
  const islandWidth = island.max.x - island.min.x;
  const size = islandWidth * GRID_SIZE_IN_ISLAND_WIDTHS;
  return {
    center: {
      x: (island.min.x + island.max.x) / 2,
      y: island.min.y,
      z: (island.min.z + island.max.z) / 2,
    },
    size,
    cellSize: islandWidth / Math.round(WALL_GRID_CELLS_ACROSS_ISLAND / WALL_CELLS_PER_GRID_CELL),
    lineOrigin: { x: island.min.x, z: island.min.z },
    fadeStartDistance: islandWidth / 2,
    fadeEndDistance: (size / 2) * GRID_FADE_END_SHARE,
  };
}
