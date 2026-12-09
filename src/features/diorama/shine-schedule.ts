/** How long one object's shine lasts, rising and fading. */
export const SHINE_SECONDS = 0.8;

const AVERAGE_PERIOD_SECONDS = 10;
const PERIOD_JITTER = 0.2;

/** What one lane shows in a frame: the object shining in it, if any, and how brightly. */
export type ShineLane = { objectIndex: number | null; intensity: number };

type ScheduleOptions = {
  objectCount: number;
  /** How many objects can shine at the same moment */
  laneCount: number;
  /** Returns a number in [0, 1); `Math.random` outside tests */
  random: () => number;
};

type RunningShine = { objectIndex: number; startedAt: number };

const intensityAt = (secondsIntoShine: number) =>
  Math.sin((Math.PI * secondsIntoShine) / SHINE_SECONDS);

/**
 * Decides when each clickable object's edges shine: each about once every ten seconds,
 * at its own random moment. At most `laneCount` objects shine at once; an object whose
 * moment comes while every lane is busy waits for the next free lane.
 */
export function createShineSchedule({ objectCount, laneCount, random }: ScheduleOptions) {
  const nextStarts = Array.from({ length: objectCount }, () => random() * AVERAGE_PERIOD_SECONDS);
  let lanes: ReadonlyArray<RunningShine | null> = Array.from({ length: laneCount }, () => null);

  const nextPeriod = () =>
    AVERAGE_PERIOD_SECONDS * (1 - PERIOD_JITTER + 2 * PERIOD_JITTER * random());

  return {
    /** Advances to `timeSeconds` and returns every lane's object and brightness. */
    step(timeSeconds: number): ReadonlyArray<ShineLane> {
      const running = lanes.map((shine) =>
        shine && timeSeconds - shine.startedAt < SHINE_SECONDS ? shine : null,
      );
      const isShining = (objectIndex: number) =>
        running.some((shine) => shine?.objectIndex === objectIndex);
      for (let objectIndex = 0; objectIndex < objectCount; objectIndex += 1) {
        const freeLane = running.indexOf(null);
        const isDue = (nextStarts[objectIndex] ?? Infinity) <= timeSeconds;
        if (freeLane !== -1 && isDue && !isShining(objectIndex)) {
          running[freeLane] = { objectIndex, startedAt: timeSeconds };
          nextStarts[objectIndex] = timeSeconds + nextPeriod();
        }
      }
      lanes = running;
      return running.map((shine) =>
        shine
          ? {
              objectIndex: shine.objectIndex,
              intensity: intensityAt(timeSeconds - shine.startedAt),
            }
          : { objectIndex: null, intensity: 0 },
      );
    },
  };
}
