import { describe, expect, it } from "vite-plus/test";
import { fireFlicker, lanternFlicker } from "./flicker";

const sampleTimes = Array.from({ length: 2000 }, (_, index) => index * 0.013);

describe("fireFlicker", () => {
  it("stays within ±20% of full brightness", () => {
    for (const time of sampleTimes) {
      const value = fireFlicker(time);
      expect(value).toBeGreaterThanOrEqual(0.8);
      expect(value).toBeLessThanOrEqual(1.2);
    }
  });

  it("returns the same value for the same time", () => {
    expect(fireFlicker(3.7)).toBe(fireFlicker(3.7));
  });

  it("changes over time", () => {
    const distinctValues = new Set(sampleTimes.map((time) => fireFlicker(time).toFixed(3)));
    expect(distinctValues.size).toBeGreaterThan(50);
  });

  it("changes smoothly between nearby moments", () => {
    for (const time of sampleTimes) {
      expect(Math.abs(fireFlicker(time + 0.001) - fireFlicker(time))).toBeLessThan(0.02);
    }
  });
});

describe("lanternFlicker", () => {
  it("follows the three-sine formula from the diorama spec", () => {
    const time = 1.234;
    const expected =
      1 +
      0.14 *
        (0.5 * Math.sin(3.1 * time) +
          0.3 * Math.sin(7.9 * time + 1.3) +
          0.2 * Math.sin(17.3 * time));
    expect(lanternFlicker(time)).toBeCloseTo(expected);
  });

  it("stays within ±14% of full brightness", () => {
    for (const time of sampleTimes) {
      expect(Math.abs(lanternFlicker(time) - 1)).toBeLessThanOrEqual(0.14);
    }
  });
});
