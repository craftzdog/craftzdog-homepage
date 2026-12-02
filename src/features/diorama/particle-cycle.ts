const SPARK_FADE_IN_PORTION = 0.08;
const SMOKE_START_OPACITY = 0.5;

type CycleTiming = {
  time: number;
  birthTime: number;
  cycleDuration: number;
};

/**
 * How far a looping particle is through its current life.
 *
 * @returns A value in [0, 1): 0 at birth, approaching 1 just before it is reborn
 */
export function cycleProgress({ time, birthTime, cycleDuration }: CycleTiming): number {
  const cycles = (time - birthTime) / cycleDuration;
  return cycles - Math.floor(cycles);
}

/**
 * Finds when a smoke or spark particle is born: the key where it is lowest.
 * The exported clips start each particle at a different point of its path.
 *
 * @param keyTimes - The clip's key times, in seconds
 * @param keyHeights - The particle's height at each key
 * @returns The key time of the lowest point
 * @throws If the clip has no keys
 */
export function findBirthTime(
  keyTimes: ReadonlyArray<number>,
  keyHeights: ReadonlyArray<number>,
): number {
  if (keyTimes.length === 0 || keyTimes.length !== keyHeights.length) {
    throw new Error("A particle clip needs one height for every key time.");
  }
  const lowestIndex = keyHeights.reduce(
    (bestIndex, height, index) =>
      height < (keyHeights[bestIndex] ?? Infinity) ? index : bestIndex,
    0,
  );
  return keyTimes[lowestIndex] ?? 0;
}

/** Smoke starts half transparent and fades out as it rises. */
export function smokeOpacity(progress: number): number {
  return SMOKE_START_OPACITY * (1 - progress);
}

/** Sparks fade in briefly so they don't pop into view, then fade out as they rise. */
export function sparkOpacity(progress: number): number {
  const fadeIn = Math.min(progress / SPARK_FADE_IN_PORTION, 1);
  return fadeIn * (1 - progress);
}
