"use client";

import { useEffect } from "react";
import { dioramaUiStore, useDioramaUiState } from "./diorama-ui-store";

const toggleShowAll = () => dioramaUiStore.toggleShowAll();

const hideAllOnEscape = (event: KeyboardEvent) => {
  if (event.key === "Escape") {
    dioramaUiStore.hideAll();
  }
};

/**
 * The "?" button at the bottom right. Pressing it lights up every clickable object and
 * shows its label; pressing it again, or Escape, hides them.
 */
export function DioramaGuideButton() {
  const { sceneStatus, isShowingAll } = useDioramaUiState();

  useEffect(() => {
    if (!isShowingAll) {
      return;
    }
    window.addEventListener("keydown", hideAllOnEscape);
    return () => window.removeEventListener("keydown", hideAllOnEscape);
  }, [isShowingAll]);

  if (sceneStatus !== "ready") {
    return null;
  }

  return (
    <button
      type="button"
      aria-pressed={isShowingAll}
      aria-label="Show what you can click"
      onClick={toggleShowAll}
      className={`fixed right-6 bottom-6 flex size-10 items-center justify-center rounded-full text-lg font-bold shadow-lg transition-colors outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${isShowingAll ? "bg-amber-300 text-stone-950" : "bg-stone-950/70 text-stone-50 hover:bg-stone-950/90"}`}
    >
      ?
    </button>
  );
}
