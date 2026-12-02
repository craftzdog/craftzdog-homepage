import { useState, type MouseEvent } from "react";
import { actionBarContentFor } from "./action-bar-content";
import { findLinkById, type DioramaLink } from "./diorama-links";
import { useDioramaUiState } from "./diorama-ui-store";
import { NO_HOVER_QUERY } from "./use-ambient-motion";
import { useMediaQuery } from "./use-media-query";

/** Pressing the button must not blur a focused text link, which would clear the highlight. */
const keepFocusWhereItIs = (event: MouseEvent) => {
  event.preventDefault();
};

type DioramaActionBarProps = {
  /** Opens a link the way a second tap on its object does */
  onOpen: (link: DioramaLink) => void;
};

/**
 * On touch screens, a bar at the bottom of the screen for the object tapped once: its
 * name, a preview line and a button that opens it. It slides away when the highlight is
 * cleared, keeping the last object's text while it does.
 */
export function DioramaActionBar({ onOpen }: DioramaActionBarProps) {
  const isTouch = useMediaQuery(NO_HOVER_QUERY);
  const { sceneStatus, highlightedId, isPanelOpen } = useDioramaUiState();
  const highlightedLink = highlightedId ? findLinkById(highlightedId) : undefined;
  const [shownLink, setShownLink] = useState<DioramaLink | null>(null);
  if (highlightedLink && highlightedLink !== shownLink) {
    setShownLink(highlightedLink);
  }

  if (!isTouch || sceneStatus !== "ready" || isPanelOpen || !shownLink) {
    return null;
  }
  const isOpen = highlightedLink !== undefined;
  const content = actionBarContentFor(shownLink);

  return (
    <aside
      aria-label="Selected object"
      aria-hidden={!isOpen}
      inert={!isOpen}
      data-open={isOpen ? "" : undefined}
      className="action-bar fixed inset-x-0 bottom-0 z-10 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
    >
      <div className="pixel-box flex items-center gap-4 py-2 pr-2 pl-4 text-stone-100">
        <div className="min-w-0 flex-1">
          <p className="truncate font-pixel text-lg text-campfire">{content.name}</p>
          <p className="truncate text-stone-300">{content.line}</p>
        </div>
        <button
          type="button"
          onMouseDown={keepFocusWhereItIs}
          onClick={() => onOpen(shownLink)}
          className="min-h-11 shrink-0 bg-campfire px-4 font-pixel text-lg text-night-sky outline-none active:bg-amber-200 focus-visible:ring-2 focus-visible:ring-campfire focus-visible:ring-offset-2 focus-visible:ring-offset-night-sky"
        >
          {content.buttonLabel}
        </button>
      </div>
    </aside>
  );
}
