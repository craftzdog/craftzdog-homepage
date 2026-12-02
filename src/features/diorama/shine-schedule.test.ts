import { describe, expect, it } from "vite-plus/test";
import { createShineSchedule, SHINE_SECONDS } from "./shine-schedule";

const FRAME = 1 / 60;

/** A repeating sequence of "random" numbers, so the schedule is predictable. */
const sequence = (values: ReadonlyArray<number>) => {
  let index = 0;
  return () => {
    const value = values[index % values.length] ?? 0;
    index += 1;
    return value;
  };
};

const run = (
  schedule: ReturnType<typeof createShineSchedule>,
  untilSeconds: number,
  onFrame: (time: number, lanes: ReturnType<typeof schedule.step>) => void,
) => {
  for (let time = 0; time < untilSeconds; time += FRAME) {
    onFrame(time, schedule.step(time));
  }
};

describe("createShineSchedule", () => {
  it("shines each object about once every ten seconds", () => {
    const schedule = createShineSchedule({ objectCount: 3, laneCount: 3, random: Math.random });
    const starts = new Map<number, number>();
    let previous: ReadonlyArray<number | null> = [null, null, null];
    run(schedule, 60, (_, lanes) => {
      lanes.forEach((lane, index) => {
        if (lane.objectIndex !== null && previous[index] !== lane.objectIndex) {
          starts.set(lane.objectIndex, (starts.get(lane.objectIndex) ?? 0) + 1);
        }
      });
      previous = lanes.map((lane) => lane.objectIndex);
    });
    for (const objectIndex of [0, 1, 2]) {
      expect(starts.get(objectIndex)).toBeGreaterThanOrEqual(5);
      expect(starts.get(objectIndex)).toBeLessThanOrEqual(8);
    }
  });

  it("gives each object its own random moment", () => {
    const schedule = createShineSchedule({
      objectCount: 2,
      laneCount: 2,
      random: sequence([0.1, 0.6]),
    });
    const firstStart = new Map<number, number>();
    run(schedule, 10, (time, lanes) => {
      for (const lane of lanes) {
        if (lane.objectIndex !== null && !firstStart.has(lane.objectIndex)) {
          firstStart.set(lane.objectIndex, time);
        }
      }
    });
    expect(firstStart.get(0)).toBeCloseTo(1, 1);
    expect(firstStart.get(1)).toBeCloseTo(6, 1);
  });

  it("rises to full and fades back within one shine", () => {
    const schedule = createShineSchedule({ objectCount: 1, laneCount: 1, random: () => 0 });
    expect(schedule.step(0)[0]?.intensity).toBeCloseTo(0);
    expect(schedule.step(SHINE_SECONDS / 2)[0]?.intensity).toBeCloseTo(1);
    expect(schedule.step(SHINE_SECONDS)[0]).toEqual({ objectIndex: null, intensity: 0 });
  });

  it("never shines more objects at once than it has lanes; the others wait", () => {
    const schedule = createShineSchedule({ objectCount: 4, laneCount: 1, random: () => 0 });
    const shown = new Set<number>();
    run(schedule, 4 * SHINE_SECONDS + 0.1, (_, lanes) => {
      expect(lanes).toHaveLength(1);
      const objectIndex = lanes[0]?.objectIndex;
      if (objectIndex !== null && objectIndex !== undefined) {
        shown.add(objectIndex);
      }
    });
    expect(shown).toEqual(new Set([0, 1, 2, 3]));
  });
});
