import { TextLink } from "./text-link";

type BackLinkProps = { href: string; label: string };

/** A link back up to the list a page belongs to, at the top of the panel's content. */
export const BackLink = ({ href, label }: BackLinkProps) => {
  return (
    <TextLink
      href={href}
      className="mb-6 inline-block font-pixel text-base text-stone-400 hover:text-campfire"
    >
      ← {label}
    </TextLink>
  );
};
