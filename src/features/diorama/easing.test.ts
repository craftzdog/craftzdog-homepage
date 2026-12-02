import { describe, expect, it } from "vite-plus/test";
import { approach } from "./easing";

describe("approach", () => {
  it("stays put when there is no time", () => {
    expect(approach({ current: 0, target: 1, deltaSeconds: 0, ratePerSecond: 3 })).toBe(0);
  });

  it("moves part of the way in one frame", () => {
    const next = approach({ current: 0, target: 1, deltaSeconds: 1 / 60, ratePerSecond: 3 });
    expect(next).toBeGreaterThan(0);
    expect(next).toBeLessThan(0.1);
  });

  it("covers the same distance whatever the frame rate", () => {
    let atSixty = 0;
    for (let frame = 0; frame < 60; frame += 1) {
      atSixty = approach({ current: atSixty, target: 1, deltaSeconds: 1 / 60, ratePerSecond: 3 });
    }
    const atOne = approach({ current: 0, target: 1, deltaSeconds: 1, ratePerSecond: 3 });
    expect(atSixty).toBeCloseTo(atOne);
  });

  it("never overshoots the target", () => {
    expect(approach({ current: 0, target: 1, deltaSeconds: 100, ratePerSecond: 3 })).toBeCloseTo(1);
  });
});
