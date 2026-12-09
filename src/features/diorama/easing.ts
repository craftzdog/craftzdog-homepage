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

/**
 * Cubic ease-out: starts fast and settles gently.
 *
 * @param progress - Linear progress, clamped to [0, 1]
 * @returns The eased progress in [0, 1]
 */
export function easeOutCubic(progress: number): number {
  const clamped = Math.min(Math.max(progress, 0), 1);
  return 1 - (1 - clamped) ** 3;
}
