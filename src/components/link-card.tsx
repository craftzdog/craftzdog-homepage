import type { ReactNode } from "react";
import { TextLink } from "./text-link";

const CARD_CLASS_NAME =
  "group block border-2 border-night-sky bg-night-sky/30 outline-none transition-colors hover:border-campfire focus-visible:border-campfire";

type LinkCardProps = {
  href: string;
  title: string;
  /** A path under `public/`; the card shows text only without one */
  image?: string | null;
  /** Small text above the title, such as a language */
  eyebrow?: string;
  children?: ReactNode;
};

/** A card with an image, a title and a short description, linking to a page or another site. */
export const LinkCard = ({ href, title, image, eyebrow, children }: LinkCardProps) => {
  return (
    <TextLink href={href} className={CARD_CLASS_NAME}>
      {image && (
        <img
          src={image}
          alt=""
          loading="lazy"
          decoding="async"
          className="aspect-video w-full object-cover"
        />
      )}
      <span className="block p-5">
        {eyebrow && <span className="mb-1 block font-pixel text-sm text-stone-400">{eyebrow}</span>}
        <span className="block text-xl font-bold text-stone-50 group-hover:text-campfire">
          {title}
        </span>
        {children && <span className="mt-1 block text-base text-stone-300">{children}</span>}
      </span>
    </TextLink>
  );
};
