import { describe, expect, it } from "vite-plus/test";
import { WALL_HEIGHT_METERS, groundGridPlacement, wallPlacements } from "./wall-geometry";

const island = {
  min: { x: -3.3, y: 0, z: -3.3 },
  max: { x: 3.3, y: 2, z: 3.3 },
};

describe("wallPlacements", () => {
  const placements = wallPlacements(island, 1.1);

  it("stands the left wall on the far edge along x = min, facing the camera side", () => {
    expect(placements.left.center).toEqual({ x: -3.3, y: 1.1 + WALL_HEIGHT_METERS / 2, z: 0 });
    expect(placements.left.width).toBeCloseTo(6.6);
    expect(placements.left.rotationY).toBeCloseTo(Math.PI / 2);
  });

  it("stands the right wall on the far edge along z = min, unrotated", () => {
    expect(placements.right.center).toEqual({ x: 0, y: 1.1 + WALL_HEIGHT_METERS / 2, z: -3.3 });
    expect(placements.right.width).toBeCloseTo(6.6);
    expect(placements.right.rotationY).toBe(0);
  });

  it("gives both walls the same height", () => {
    expect(placements.left.height).toBe(WALL_HEIGHT_METERS);
    expect(placements.right.height).toBe(WALL_HEIGHT_METERS);
  });

  it("lists the walls' top corners for framing the camera", () => {
    const topY = 1.1 + WALL_HEIGHT_METERS;
    expect(placements.topCorners).toEqual([
      { x: -3.3, y: topY, z: 3.3 },
      { x: -3.3, y: topY, z: -3.3 },
      { x: 3.3, y: topY, z: -3.3 },
    ]);
  });
});

describe("groundGridPlacement", () => {
  const grid = groundGridPlacement(island);

  it("lies flat at the bottom of the island, centred under it", () => {
    expect(grid.center).toEqual({ x: 0, y: 0, z: 0 });
  });

  it("uses cells about three times the walls' grid cells", () => {
    expect(grid.cellSize / (6.6 / 16)).toBeCloseTo(3, 0);
  });

  it("snaps the cells to the island, so lines run along all four of its edges", () => {
    const cellsAcross = 6.6 / grid.cellSize;
    expect(cellsAcross).toBeCloseTo(Math.round(cellsAcross));
  });

  it("starts its lines at the island's far corner", () => {
    expect(grid.lineOrigin).toEqual({ x: -3.3, z: -3.3 });
  });

  it("reaches well beyond the island and fades out before its edge", () => {
    expect(grid.size).toBeGreaterThan(6.6 * 2);
    expect(grid.fadeEndDistance).toBeLessThanOrEqual(grid.size / 2);
    expect(grid.fadeStartDistance).toBeLessThan(grid.fadeEndDistance);
  });
});
