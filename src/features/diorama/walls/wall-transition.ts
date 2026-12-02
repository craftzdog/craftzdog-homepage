import { easeOutCubic } from "../easing";

const FADE_OUT_SECONDS = 0.12;
const FADE_IN_SECONDS = 0.28;

/** What the hologram walls show, and how far through a change they are. */
export type WallTransition = {
  /** The content drawn on the walls right now, or `null` before anything is drawn */
  shownKey: string | null;
  /** Linear fade level: 0 hidden, 1 fully shown; see {@link wallOpacity} for the eased value */
  level: number;
};

export const INITIAL_WALL_TRANSITION: WallTransition = {
  shownKey: null,
  level: 0,
};

type StepInput = {
  /** The content the walls should show */
  targetKey: string;
  deltaSeconds: number;
};

type StepResult = {
  state: WallTransition;
  /** The content to draw onto the walls this frame, or `null` to keep what is there */
  redrawKey: string | null;
};

/**
 * Advances the walls by one frame. When the target changes, the old content fades out in
 * 0.12 s; then the new content is drawn and fades in over 0.28 s.
 */
export function stepWallTransition(state: WallTransition, input: StepInput): StepResult {
  const { targetKey, deltaSeconds } = input;
  if (state.shownKey === targetKey) {
    const level = Math.min(state.level + deltaSeconds / FADE_IN_SECONDS, 1);
    return { state: { ...state, level }, redrawKey: null };
  }

  const level = Math.max(state.level - deltaSeconds / FADE_OUT_SECONDS, 0);
  if (state.shownKey !== null && level > 0) {
    return { state: { ...state, level }, redrawKey: null };
  }
  return {
    state: { shownKey: targetKey, level: 0 },
    redrawKey: targetKey,
  };
}

/** How visible the walls are, eased so a fade starts fast and settles gently. */
export function wallOpacity(state: WallTransition): number {
  return easeOutCubic(state.level);
}
