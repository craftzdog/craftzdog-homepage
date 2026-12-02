type ApproachInput = {
  current: number;
  target: number;
  deltaSeconds: number;
  /** How quickly the gap closes: the gap shrinks by a factor of e every 1/rate seconds */
  ratePerSecond: number;
};

/**
 * Moves a value smoothly towards a target, the same amount per second at any frame rate.
 *
 * @returns The value after `deltaSeconds`
 */
export function approach({ current, target, deltaSeconds, ratePerSecond }: ApproachInput): number {
  const progress = 1 - Math.exp(-ratePerSecond * deltaSeconds);
  return current + (target - current) * progress;
}
