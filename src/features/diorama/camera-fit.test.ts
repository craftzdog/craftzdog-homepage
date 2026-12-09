import { describe, expect, it } from "vite-plus/test";
import { fitOrthographicFrustum, orbitAngles } from "./camera-fit";

const islandExtent = { halfWidth: 5.75, halfHeight: 4.3125 };

describe("fitOrthographicFrustum", () => {
  it("keeps the authored framing at the authored 4:3 aspect", () => {
    expect(fitOrthographicFrustum(4 / 3, islandExtent)).toEqual(islandExtent);
  });

  it("widens the view on wide screens, keeping the full height", () => {
    const frustum = fitOrthographicFrustum(2, islandExtent);
    expect(frustum.halfHeight).toBeCloseTo(4.3125);
    expect(frustum.halfWidth).toBeCloseTo(8.625);
  });

  it("scales the island down to fit the width on tall, narrow screens", () => {
    const frustum = fitOrthographicFrustum(0.5, islandExtent);
    expect(frustum.halfWidth).toBeCloseTo(5.75);
    expect(frustum.halfHeight).toBeCloseTo(11.5);
  });

  it("rejects a non-positive aspect", () => {
    expect(() => fitOrthographicFrustum(0, islandExtent)).toThrow();
  });
});

describe("orbitAngles", () => {
  it("is centred when the pointer is in the middle", () => {
    expect(orbitAngles({ x: 0, y: 0 }, 4)).toEqual({ azimuth: 0, elevation: 0 });
  });

  it("turns up to the maximum angle at the screen edges", () => {
    const angles = orbitAngles({ x: 1, y: -1 }, 4);
    expect(angles.azimuth).toBeCloseTo((4 * Math.PI) / 180);
    expect(angles.elevation).toBeCloseTo((-4 * Math.PI) / 180);
  });

  it("clamps pointer positions outside the screen", () => {
    expect(orbitAngles({ x: 3, y: 0 }, 4).azimuth).toBeCloseTo((4 * Math.PI) / 180);
  });
});
