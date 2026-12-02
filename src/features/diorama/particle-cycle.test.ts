import { describe, expect, it } from "vite-plus/test";
import { cycleProgress, findBirthTime, smokeOpacity, sparkOpacity } from "./particle-cycle";

describe("cycleProgress", () => {
  it("is 0 at the particle's birth", () => {
    expect(cycleProgress({ time: 1.5, birthTime: 1.5, cycleDuration: 4 })).toBe(0);
  });

  it("grows linearly through the cycle", () => {
    expect(cycleProgress({ time: 2.5, birthTime: 1.5, cycleDuration: 4 })).toBeCloseTo(0.25);
  });

  it("wraps around after a full cycle", () => {
    expect(cycleProgress({ time: 6.5, birthTime: 1.5, cycleDuration: 4 })).toBeCloseTo(0.25);
  });

  it("stays positive before the birth time", () => {
    expect(cycleProgress({ time: 0.5, birthTime: 1.5, cycleDuration: 4 })).toBeCloseTo(0.75);
  });
});

describe("findBirthTime", () => {
  it("returns the key time where the particle is lowest", () => {
    const times = [0.1, 0.2, 0.3, 0.4];
    const heights = [5, 9, 1, 3];
    expect(findBirthTime(times, heights)).toBe(0.3);
  });

  it("throws when the track has no keys", () => {
    expect(() => findBirthTime([], [])).toThrow();
  });
});

describe("smokeOpacity", () => {
  it("starts at 0.5 and fades to 0", () => {
    expect(smokeOpacity(0)).toBe(0.5);
    expect(smokeOpacity(0.5)).toBeCloseTo(0.25);
    expect(smokeOpacity(1)).toBe(0);
  });
});

describe("sparkOpacity", () => {
  it("fades in over the first 8% of the cycle", () => {
    expect(sparkOpacity(0)).toBe(0);
    expect(sparkOpacity(0.04)).toBeCloseTo(0.5 * 0.96);
  });

  it("then fades out linearly", () => {
    expect(sparkOpacity(0.08)).toBeCloseTo(0.92);
    expect(sparkOpacity(0.5)).toBeCloseTo(0.5);
    expect(sparkOpacity(1)).toBe(0);
  });
});
