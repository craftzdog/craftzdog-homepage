"use client";

import { lazy, Suspense, useCallback, useState, useSyncExternalStore } from "react";

const DioramaCanvas = lazy(() =>
  import("./diorama-canvas").then((module) => ({ default: module.DioramaCanvas })),
);

const subscribeToNothing = () => () => {};
const isInBrowser = () => true;
const isOnServer = () => false;

/**
 * The stage layer: the diorama filling the viewport behind everything else.
 * Mount it once in the root layout so it never reloads when the route changes.
 * Shows the night sky colour until the model is ready, then fades the scene in.
 */
export function DioramaStage() {
  const isClient = useSyncExternalStore(subscribeToNothing, isInBrowser, isOnServer);
  const [isReady, setIsReady] = useState(false);
  const handleReady = useCallback(() => setIsReady(true), []);

  return (
    <div aria-hidden className="fixed inset-0 -z-10 bg-night-sky">
      <div
        className={`h-full w-full transition-opacity duration-1000 motion-reduce:transition-none ${isReady ? "opacity-100" : "opacity-0"}`}
      >
        {isClient && (
          <Suspense fallback={null}>
            <DioramaCanvas onReady={handleReady} />
          </Suspense>
        )}
      </div>
    </div>
  );
}
