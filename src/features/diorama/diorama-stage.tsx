"use client";

import { lazy, Suspense, useCallback, useState, useSyncExternalStore } from "react";
import { useRouter } from "waku";
import { rememberPanelOrigin, type ScreenPoint } from "../panel/panel-origin";
import { SCENE_ASSET_URLS } from "./diorama-assets";
import type { DioramaLink } from "./diorama-links";
import { dioramaUiStore, useDioramaUiState } from "./diorama-ui-store";
import { DioramaActionBar } from "./diorama-action-bar";
import { LoadingIndicator } from "./loading-indicator";
import { ObjectLabels } from "./object-labels";
import { toRouteHref } from "./route-href";
import { SceneErrorBoundary } from "./scene-error-boundary";

const DioramaCanvas = lazy(() =>
  import("./diorama-canvas").then((module) => ({ default: module.DioramaCanvas })),
);

/** A still of the diorama, captured from the running site by `scripts/capture-diorama-stills.ts`. */
export const DIORAMA_STILL_URL = "/images/diorama-still.jpg";

const subscribeToNothing = () => () => {};
const isInBrowser = () => true;
const isOnServer = () => false;

const centerOf = (element: HTMLElement): ScreenPoint => {
  const bounds = element.getBoundingClientRect();
  return { x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 };
};

const markSceneReady = () => dioramaUiStore.setSceneStatus("ready");
const markSceneFailed = () => dioramaUiStore.setSceneStatus("failed");

/**
 * The stage layer: the diorama filling the viewport behind everything else.
 * Mount it once in the root layout so it never reloads when the route changes.
 * Starts fetching the model and its decoder with the page, shows the night sky colour
 * until the model is ready, then fades the scene in;
 * if the scene cannot be rendered, it shows a still image instead. On touch screens it
 * adds a bar with an Open button for the object tapped once.
 */
export function DioramaStage() {
  const isClient = useSyncExternalStore(subscribeToNothing, isInBrowser, isOnServer);
  const { sceneStatus, highlightedId } = useDioramaUiState();
  const router = useRouter();
  const [labels] = useState(() => new Map<string, HTMLElement>());

  const openLink = useCallback(
    (link: DioramaLink) => {
      dioramaUiStore.clearHighlight();
      if (link.opensInNewTab) {
        window.open(link.href, "_blank", "noopener,noreferrer");
        return;
      }
      const label = labels.get(link.id);
      if (label) {
        rememberPanelOrigin(link.href, centerOf(label));
      }
      void router.push(toRouteHref(link.href));
    },
    [router, labels],
  );

  return (
    <>
      <div
        aria-hidden
        data-diorama-status={sceneStatus}
        className={`fixed inset-0 overflow-hidden bg-night-sky ${highlightedId ? "cursor-pointer" : ""}`}
      >
        {sceneStatus === "failed" ? (
          <img src={DIORAMA_STILL_URL} alt="" className="h-full w-full object-contain" />
        ) : (
          <div
            className={`h-full w-full transition-opacity duration-400 ease-out motion-reduce:transition-none ${sceneStatus === "ready" ? "opacity-100" : "opacity-0"}`}
          >
            {isClient && (
              <SceneErrorBoundary onError={markSceneFailed}>
                <Suspense fallback={null}>
                  <DioramaCanvas onReady={markSceneReady} onOpen={openLink} labels={labels} />
                </Suspense>
              </SceneErrorBoundary>
            )}
          </div>
        )}
        <ObjectLabels labels={labels} />
        {SCENE_ASSET_URLS.map((url) => (
          <link key={url} rel="preload" href={url} as="fetch" crossOrigin="anonymous" />
        ))}
      </div>
      {sceneStatus === "loading" && <LoadingIndicator />}
      <DioramaActionBar onOpen={openLink} />
    </>
  );
}
