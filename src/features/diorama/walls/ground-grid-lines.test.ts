import { describe, expect, it } from "vite-plus/test";
import { groundGridLines } from "./ground-grid-lines";

const placement = {
  center: { x: 0, y: 1, z: 0 },
  size: 4,
  cellSize: 1,
  lineOrigin: { x: -1, z: -1 },
  fadeStartDistance: 0.5,
  fadeEndDistance: 2,
};

const vertexAt = (positions: Float32Array, index: number) => ({
  x: positions[index * 3] ?? Number.NaN,
  y: positions[index * 3 + 1] ?? Number.NaN,
  z: positions[index * 3 + 2] ?? Number.NaN,
});

describe("groundGridLines", () => {
  const lines = groundGridLines(placement);
  const vertexCount = lines.positions.length / 3;

  const fadeAt = (x: number, z: number) => {
    for (let index = 0; index < vertexCount; index += 1) {
      const vertex = vertexAt(lines.positions, index);
      if (vertex.x === x && vertex.z === z) {
        return lines.fade[index];
      }
    }
    return undefined;
  };

  it("draws 5 lines each way across a 4-cell grid, one segment per cell", () => {
    expect(vertexCount).toBe(2 * 5 * 4 * 2);
    expect(lines.fade).toHaveLength(vertexCount);
  });

  it("keeps every vertex flat at the floor height", () => {
    for (let index = 0; index < vertexCount; index += 1) {
      expect(vertexAt(lines.positions, index).y).toBe(1);
    }
  });

  it("puts lines on the walls' grid, through the island's far corner", () => {
    const xs = new Set(
      Array.from({ length: vertexCount }, (_, index) => vertexAt(lines.positions, index).x),
    );
    expect(xs).toContain(-1);
    expect([...xs].every((x) => Number.isInteger(x))).toBe(true);
  });

  it("is fully visible near the centre and gone at the edge", () => {
    expect(fadeAt(0, 0)).toBe(1);
    expect(fadeAt(2, 2)).toBe(0);
  });
});
