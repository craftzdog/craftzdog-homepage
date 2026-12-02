import { findLinkById } from "../diorama-links";

/** What to draw on the two hologram walls. */
export type WallContent = {
  /** Identifies the content; the walls redraw when it changes */
  key: string;
  /** Left wall: large heading */
  heading: string;
  /** Left wall: short lines under the heading */
  lines: ReadonlyArray<string>;
  /** Right wall: text, when there is no thumbnail */
  rightText: string | null;
  /** Right wall: an image to pixelate */
  thumbnailUrl: string | null;
};

const welcomeContent = (isTouch: boolean): WallContent => ({
  key: isTouch ? "welcome-touch" : "welcome",
  heading: "Welcome to my homepage",
  lines: ["I'm Takuya, an indie app developer in Japan."],
  rightText: isTouch
    ? "Tap something to see where it leads."
    : "Hover over something to see where it leads. Click to open it.",
  thumbnailUrl: null,
});

type WallContentInput = {
  highlightedId: string | null;
  /** The link whose page is open in the panel */
  panelPageId: string | null;
  /** Whether the visitor uses a touch screen with no hover */
  isTouch: boolean;
};

/**
 * The walls preview the highlighted object's page, or else the page open in the panel, and
 * welcome the visitor with how to explore when there is neither.
 */
export function wallContentFor({
  highlightedId,
  panelPageId,
  isTouch,
}: WallContentInput): WallContent {
  const previewedId = highlightedId ?? panelPageId;
  const link = previewedId ? findLinkById(previewedId) : undefined;
  if (!link) {
    return welcomeContent(isTouch);
  }
  return {
    key: link.id,
    heading: link.label,
    lines: link.preview.lines,
    rightText: null,
    thumbnailUrl: link.preview.thumbnailUrl,
  };
}
