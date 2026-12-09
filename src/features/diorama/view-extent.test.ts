import { describe, expect, it } from "vite-plus/test";
import { viewExtentOf } from "./view-extent";

const axes = {
  origin: { x: 0, y: 0, z: 0 },
  right: { x: 1, y: 0, z: 0 },
  up: { x: 0, y: 1, z: 0 },
};

describe("viewExtentOf", () => {
  it("measures a box centred on the origin", () => {
    const extent = viewExtentOf(
      [
        { x: -2, y: -1, z: 5 },
        { x: 2, y: 1, z: -5 },
      ],
      axes,
    );
    expect(extent).toEqual({ halfWidth: 2, halfHeight: 1, centerRight: 0, centerUp: 0 });
  });

  it("reports how far the content's centre is from the origin", () => {
    const extent = viewExtentOf(
      [
        { x: 0, y: 0, z: 0 },
        { x: 4, y: 6, z: 0 },
      ],
      axes,
    );
    expect(extent).toEqual({ halfWidth: 2, halfHeight: 3, centerRight: 2, centerUp: 3 });
  });

  it("measures along tilted camera axes", () => {
    const extent = viewExtentOf(
      [
        { x: 1, y: 1, z: 0 },
        { x: -1, y: -1, z: 0 },
      ],
      { ...axes, right: { x: Math.SQRT1_2, y: Math.SQRT1_2, z: 0 } },
    );
    expect(extent.halfWidth).toBeCloseTo(Math.SQRT2);
  });

  it("needs at least one point", () => {
    expect(() => viewExtentOf([], axes)).toThrow();
  });
});
