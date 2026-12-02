import type { ReactNode } from "react";

type HeadingProps = { children: ReactNode };

/** The page's one `h1`. */
export const PageHeading = ({ children }: HeadingProps) => {
  return <h1 className="text-4xl font-bold tracking-tight text-stone-50">{children}</h1>;
};

/** A section of the page, in the pixel type of the panel's title bar. */
export const SectionHeading = ({ children }: HeadingProps) => {
  return <h2 className="mt-10 mb-4 font-pixel text-2xl text-campfire">{children}</h2>;
};
