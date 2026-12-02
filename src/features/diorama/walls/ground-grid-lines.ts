import type { GroundGridPlacement } from "./wall-geometry";

/** Vertex data for the floor grid, drawn as line segments. */
export type GroundGridLines = {
  /** x, y, z for each vertex; every two vertices make one segment */
  positions: Float32Array;
  /** 1 where a line is fully visible, 0 where it has faded out, per vertex */
  fade: Float32Array;
};

const smoothstep = (edgeStart: number, edgeEnd: number, value: number) => {
  const progress = Math.min(Math.max((value - edgeStart) / (edgeEnd - edgeStart), 0), 1);
  return progress * progress * (3 - 2 * progress);
};

const firstLineAtOrAfter = (start: number, origin: number, cellSize: number) =>
  origin + Math.ceil((start - origin) / cellSize - 1e-9) * cellSize;

/**
 * Builds the floor grid: lines in both directions, split into one segment per cell so that
 * each vertex can carry its own fade as the grid spreads away from the centre.
 */
export function groundGridLines(placement: GroundGridPlacement): GroundGridLines {
  const { center, size, cellSize, lineOrigin, fadeStartDistance, fadeEndDistance } = placement;
  const cells = Math.round(size / cellSize);
  const startX = firstLineAtOrAfter(center.x - size / 2, lineOrigin.x, cellSize);
  const startZ = firstLineAtOrAfter(center.z - size / 2, lineOrigin.z, cellSize);
  const vertexCount = 2 * (cells + 1) * cells * 2;
  const positions = new Float32Array(vertexCount * 3);
  const fade = new Float32Array(vertexCount);
  let vertex = 0;

  const addVertex = (x: number, z: number) => {
    positions.set([x, center.y, z], vertex * 3);
    const distance = Math.hypot(x - center.x, z - center.z);
    fade[vertex] = 1 - smoothstep(fadeStartDistance, fadeEndDistance, distance);
    vertex += 1;
  };

  for (let line = 0; line <= cells; line += 1) {
    for (let segment = 0; segment < cells; segment += 1) {
      const along = startX + segment * cellSize;
      const across = startZ + line * cellSize;
      addVertex(along, across);
      addVertex(along + cellSize, across);
      const alongZ = startZ + segment * cellSize;
      const acrossX = startX + line * cellSize;
      addVertex(acrossX, alongZ);
      addVertex(acrossX, alongZ + cellSize);
    }
  }
  return { positions, fade };
}
