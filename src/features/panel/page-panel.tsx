"use client";

import { useCallback, useEffect, type ReactNode } from "react";
import { useRouter } from "waku";
import { dioramaUiStore } from "../diorama/diorama-ui-store";
import { panelRouteFor } from "./panel-route";
import { TerminalPanel } from "./terminal-panel";

type PagePanelProps = { children: ReactNode };

/**
 * Shows the current page in the terminal panel on every route but the home page, where the
 * page renders on its own. Closing the panel goes home. Tells the diorama which page is open.
 */
export function PagePanel({ children }: PagePanelProps) {
  const router = useRouter();
  const route = panelRouteFor(router.path);
  const pageId = route?.pageId ?? null;
  const isOpen = route !== null;

  useEffect(() => {
    if (isOpen) {
      dioramaUiStore.openPanel(pageId);
    } else {
      dioramaUiStore.closePanel();
    }
  }, [isOpen, pageId]);

  const goHome = useCallback(() => {
    void router.push("/");
  }, [router]);

  if (!route) {
    return children;
  }
  return (
    <TerminalPanel title={route.title} path={router.path} onClosed={goHome}>
      {children}
    </TerminalPanel>
  );
}
