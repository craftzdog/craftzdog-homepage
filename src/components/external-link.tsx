import type { ReactNode } from "react";

type ExternalLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
};

/** A link to another site, opened in a new tab. */
export const ExternalLink = ({ href, className, children }: ExternalLinkProps) => {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  );
};
