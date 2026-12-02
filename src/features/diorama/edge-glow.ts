import type { ShineLane } from "./shine-schedule";

/** Below this, a fading highlight no longer holds the glow. */
const VISIBLE_HIGHLIGHT = 0.01;

type EdgeGlowInput = {
  /** Each object's eased highlight, from 0 at rest to 1 while hovered or tapped */
  highlights: ReadonlyArray<number>;
  /** The object the schedule wants to shine now, and how brightly */
  shine: ShineLane;
  isPanelOpen: boolean;
};

/**
 * Which object's outer edges glow this frame, and how brightly. A highlighted object
 * glows steadily and wins over the scheduled shine; nothing glows while a page is open.
 */
export function edgeGlowFor({ highlights, shine, isPanelOpen }: EdgeGlowInput): ShineLane {
  const strongest = highlights.reduce(
    (best, highlight, index) => (highlight > (highlights[best] ?? 0) ? index : best),
    0,
  );
  const strongestHighlight = highlights[strongest] ?? 0;
  if (strongestHighlight > VISIBLE_HIGHLIGHT) {
    return { objectIndex: strongest, intensity: strongestHighlight };
  }
  if (isPanelOpen) {
    return { objectIndex: null, intensity: 0 };
  }
  return shine;
}
