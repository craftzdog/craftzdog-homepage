type SelectInput = {
  /** The `pointerType` of the click or tap */
  pointerType: string;
  /** The link of the object that was clicked or tapped */
  selectedId: string;
  /** The link that is highlighted right now, if any */
  highlightedId: string | null;
};

/**
 * Decides what clicking or tapping an object does. A mouse or pen opens the link at once.
 * On a touch screen there is no hover, so the first tap highlights the object and shows
 * its label, and a second tap on the same object opens it.
 */
export function resolveSelectIntent({
  pointerType,
  selectedId,
  highlightedId,
}: SelectInput): "open" | "highlight" {
  if (pointerType !== "touch") {
    return "open";
  }
  return selectedId === highlightedId ? "open" : "highlight";
}

/**
 * The kind of pointer behind a click: the pointer that went down for it. Safari on iOS
 * reports a tap's `click` with `pointerType` "mouse", so the click's own type is only a
 * fallback.
 */
export function clickPointerType(
  click: MouseEvent | { pointerType?: string },
  lastPointerDownType: string | null,
): string {
  const ownPointerType = "pointerType" in click ? click.pointerType : undefined;
  return lastPointerDownType || ownPointerType || "mouse";
}
