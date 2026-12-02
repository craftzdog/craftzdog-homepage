import type { ReactNode } from "react";
import { Link } from "waku";
import { toRouteHref } from "../features/diorama/route-href";
import { ExternalLink } from "./external-link";

/** The look of a link in running text inside the panel. */
export const TEXT_LINK_CLASS_NAME =
  "text-campfire underline decoration-campfire/40 underline-offset-4 hover:decoration-campfire";

type TextLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
};

/** A link in running text: a page of this site in the panel, or another site in a new tab. */
export const TextLink = ({ href, className = TEXT_LINK_CLASS_NAME, children }: TextLinkProps) => {
  if (/^https?:/u.test(href)) {
    return (
      <ExternalLink href={href} className={className}>
        {children}
      </ExternalLink>
    );
  }
  return (
    <Link to={toRouteHref(href)} className={className}>
      {children}
    </Link>
  );
};
