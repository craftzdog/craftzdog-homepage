import { valueNoise1d } from "./noise";

const FIRE_FLICKER_AMOUNT = 0.2;
const FIRE_FLICKER_OCTAVES = [
  { frequency: 6, weight: 0.6 },
  { frequency: 13, weight: 0.3 },
  { frequency: 29, weight: 0.1 },
] as const;

/**
 * Brightness multiplier for the campfire light, shared by every material it lights.
 *
 * @param timeSeconds - Seconds since the scene started
 * @returns A value that wanders smoothly between 0.8 and 1.2
 */
export function fireFlicker(timeSeconds: number): number {
  const noise = FIRE_FLICKER_OCTAVES.reduce(
    (sum, octave, octaveIndex) =>
      sum + octave.weight * valueNoise1d(timeSeconds * octave.frequency, octaveIndex),
    0,
  );
  return 1 + FIRE_FLICKER_AMOUNT * noise;
}

/**
 * Brightness multiplier for the lantern: slower and calmer than the fire.
 * Applied to the lantern's baked light, its glass and its glare alike.
 *
 * @param timeSeconds - Seconds since the scene started
 * @returns A value between 0.86 and 1.14
 */
export function lanternFlicker(timeSeconds: number): number {
  return (
    1 +
    0.14 *
      (0.5 * Math.sin(3.1 * timeSeconds) +
        0.3 * Math.sin(7.9 * timeSeconds + 1.3) +
        0.2 * Math.sin(17.3 * timeSeconds))
  );
}
