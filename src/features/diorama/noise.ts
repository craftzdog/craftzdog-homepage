/**
 * Hashes an integer (and an optional second integer) to a repeatable value in [0, 1).
 *
 * @param value - The integer to hash
 * @param salt - A second integer that selects an independent sequence
 * @returns A pseudo-random number in [0, 1)
 */
export function hashToUnit(value: number, salt = 0): number {
  let hash = Math.imul(value | 0, 0x27_d4_eb_2d) ^ Math.imul(salt | 0, 0x16_56_67_b1);
  hash = Math.imul(hash ^ (hash >>> 15), 0x85_eb_ca_6b);
  hash = Math.imul(hash ^ (hash >>> 13), 0xc2_b2_ae_35);
  hash ^= hash >>> 16;
  return (hash >>> 0) / 4_294_967_296;
}

const smoothstep = (fraction: number) => fraction * fraction * (3 - 2 * fraction);

/**
 * One-dimensional value noise: random values at whole numbers, eased in between.
 *
 * @param position - Where to sample the noise
 * @param salt - Selects an independent noise sequence
 * @returns A smoothly varying value in [-1, 1]
 */
export function valueNoise1d(position: number, salt = 0): number {
  const lower = Math.floor(position);
  const blend = smoothstep(position - lower);
  const start = hashToUnit(lower, salt);
  const end = hashToUnit(lower + 1, salt);
  return (start + (end - start) * blend) * 2 - 1;
}
