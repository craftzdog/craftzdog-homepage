import { useSyncExternalStore } from "react";

/** Whether the 3D scene is still loading, on screen, or could not be rendered. */
export type SceneStatus = "loading" | "ready" | "failed";

/** State shared by the 3D scene and the page around it. */
export type DioramaUiState = {
  sceneStatus: SceneStatus;
  /** The link whose object is highlighted, from hover, a first tap, or a focused text link */
  highlightedId: string | null;
  /** Whether the "?" button is showing every clickable object and its label */
  isShowingAll: boolean;
};

const INITIAL_STATE: DioramaUiState = {
  sceneStatus: "loading",
  highlightedId: null,
  isShowingAll: false,
};

const createDioramaUiStore = () => {
  let state = INITIAL_STATE;
  const listeners = new Set<() => void>();

  const update = (next: DioramaUiState) => {
    if (
      next.sceneStatus === state.sceneStatus &&
      next.highlightedId === state.highlightedId &&
      next.isShowingAll === state.isShowingAll
    ) {
      return;
    }
    state = next;
    for (const listener of listeners) {
      listener();
    }
  };

  return {
    getSnapshot: () => state,
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    highlight: (id: string) => update({ ...state, highlightedId: id }),
    /** Clears the highlight; with an id, only if that link is still the highlighted one. */
    clearHighlight: (id?: string) => {
      if (id === undefined || state.highlightedId === id) {
        update({ ...state, highlightedId: null });
      }
    },
    toggleShowAll: () => update({ ...state, isShowingAll: !state.isShowingAll }),
    hideAll: () => update({ ...state, isShowingAll: false }),
    setSceneStatus: (sceneStatus: SceneStatus) => update({ ...state, sceneStatus }),
    reset: () => update(INITIAL_STATE),
  };
};

/** The one store for the diorama's UI state, shared across the canvas and the page. */
export const dioramaUiStore = createDioramaUiStore();

/** Whether a link's object is lit up: it is highlighted, or every object is being shown. */
export function isLinkLit(
  linkId: string,
  { highlightedId, isShowingAll }: Pick<DioramaUiState, "highlightedId" | "isShowingAll">,
): boolean {
  return isShowingAll || highlightedId === linkId;
}

const getServerSnapshot = () => INITIAL_STATE;

/** Reads the diorama's UI state and re-renders when it changes. */
export function useDioramaUiState(): DioramaUiState {
  return useSyncExternalStore(
    dioramaUiStore.subscribe,
    dioramaUiStore.getSnapshot,
    getServerSnapshot,
  );
}
