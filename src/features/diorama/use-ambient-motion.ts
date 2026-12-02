import { useMediaQuery } from "./use-media-query";

/** Matches when the visitor asks for reduced motion. */
export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/** Matches on touch screens, which have no hover. */
export const NO_HOVER_QUERY = "(hover: none)";

/**
 * Whether decorative motion that follows the pointer should run.
 * It is off when the visitor asks for reduced motion, and on touch screens.
 */
export function useAmbientMotion(): boolean {
  return !useMediaQuery(`${REDUCED_MOTION_QUERY}, ${NO_HOVER_QUERY}`);
}
