"use client";

import { Link } from "waku";
import { DIORAMA_LINKS, type DioramaLink } from "./diorama-links";
import { dioramaUiStore, useDioramaUiState } from "./diorama-ui-store";
import { toRouteHref } from "./route-href";

const LINK_CLASS_NAME =
  "block rounded px-2 py-1 text-stone-100 outline-none hover:bg-stone-50/10 focus-visible:bg-stone-50/15 focus-visible:ring-2 focus-visible:ring-amber-300";

const TextLink = ({ link }: { link: DioramaLink }) => {
  const highlight = () => dioramaUiStore.highlight(link.id);
  const clearHighlight = () => dioramaUiStore.clearHighlight(link.id);

  if (link.opensInNewTab) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noreferrer"
        className={LINK_CLASS_NAME}
        onFocus={highlight}
        onBlur={clearHighlight}
      >
        {link.label}
      </a>
    );
  }
  return (
    <Link
      to={toRouteHref(link.href)}
      className={LINK_CLASS_NAME}
      onFocus={highlight}
      onBlur={clearHighlight}
    >
      {link.label}
    </Link>
  );
};

/**
 * Every destination in the diorama as plain links, for keyboards, screen readers and
 * search engines. Hidden until one of them has keyboard focus, and always shown when
 * the 3D scene could not be rendered. Focusing a link highlights its object.
 */
export function DioramaTextLinks() {
  const { sceneStatus } = useDioramaUiState();
  const visibility =
    sceneStatus === "failed" ? "" : "sr-only focus-within:not-sr-only focus-within:fixed";

  return (
    <nav
      aria-label="Site"
      className={`top-20 left-6 rounded-lg bg-stone-950/70 p-2 backdrop-blur ${sceneStatus === "failed" ? "fixed" : ""} ${visibility}`}
    >
      <ul>
        {DIORAMA_LINKS.map((link) => (
          <li key={link.id}>
            <TextLink link={link} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
