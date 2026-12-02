import type { LinkProps } from "waku/router/client";

/** A path that Waku's router can navigate to. */
export type RouteHref = LinkProps["to"];

/**
 * Hands a diorama link's path to Waku's router. Waku types its routes from the pages that
 * exist, and the diorama links to pages that are built later.
 */
export function toRouteHref(href: string): RouteHref {
  return href as RouteHref;
}
