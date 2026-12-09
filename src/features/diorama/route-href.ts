import type { LinkProps } from "waku/router/client";

/** A path that Waku's router can navigate to. */
export type RouteHref = LinkProps["to"];

/**
 * Hands a diorama link's path to Waku's router, which types its routes from the pages that
 * exist, while a link's `href` is a plain string.
 */
export function toRouteHref(href: string): RouteHref {
  return href as RouteHref;
}
