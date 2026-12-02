import { useSyncExternalStore } from "react";

const MOTION_BLOCKING_QUERY = "(prefers-reduced-motion: reduce), (hover: none)";

const subscribe = (onChange: () => void) => {
  const query = window.matchMedia(MOTION_BLOCKING_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

const allowsAmbientMotion = () => !window.matchMedia(MOTION_BLOCKING_QUERY).matches;

const allowsAmbientMotionOnServer = () => false;

/**
 * Whether decorative motion that follows the pointer should run.
 * It is off when the visitor asks for reduced motion, and on touch screens.
 */
export function useAmbientMotion(): boolean {
  return useSyncExternalStore(subscribe, allowsAmbientMotion, allowsAmbientMotionOnServer);
}
