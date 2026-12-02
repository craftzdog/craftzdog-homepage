import { DIORAMA_LINKS } from "../diorama/diorama-links";

/** What the panel shows for a route. */
export type PanelRoute = {
  /** The title bar text: the page's path, written like a terminal's working directory */
  title: string;
  /** The diorama link whose section the page belongs to, or `null` for a page with no object */
  pageId: string | null;
};

const stripTrailingSlash = (path: string) =>
  path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;

const isInSection = (path: string, sectionPath: string) =>
  path === sectionPath || path.startsWith(`${sectionPath}/`);

/** The panel for a route, or `null` on the home page, where the panel is closed. */
export function panelRouteFor(path: string): PanelRoute | null {
  const normalizedPath = stripTrailingSlash(path);
  if (normalizedPath === "/") {
    return null;
  }
  const link = DIORAMA_LINKS.find(
    (candidate) => !candidate.opensInNewTab && isInSection(normalizedPath, candidate.href),
  );
  return { title: `~${normalizedPath}`, pageId: link?.id ?? null };
}
