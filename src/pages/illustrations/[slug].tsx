import { BackLink } from "../../components/back-link";
import { PageHeading } from "../../components/page-heading";
import { PageMeta, pageTitle } from "../../components/page-meta";
import { TextLink } from "../../components/text-link";
import {
  findIllustration,
  ILLUSTRATIONS,
  imageUrlOf,
  neighboursOf,
  type Illustration,
} from "../../features/illustrations/illustrations";

type IllustrationPageProps = { slug: string };

const NeighbourLink = ({ illustration, label }: { illustration: Illustration; label: string }) => (
  <TextLink
    href={`/illustrations/${illustration.slug}`}
    className="font-pixel text-base text-stone-400 hover:text-campfire"
  >
    {label}
  </TextLink>
);

export default async function IllustrationPage({ slug }: IllustrationPageProps) {
  const illustration = findIllustration(slug);
  if (!illustration) {
    throw new Error(`No illustration with the slug "${slug}"`);
  }
  const { previous, next } = neighboursOf(slug);
  return (
    <>
      <PageMeta
        title={pageTitle(illustration.title)}
        description={`An illustration from ${illustration.year}.`}
        socialImage={imageUrlOf(illustration, "webp")}
      />
      <BackLink href="/illustrations" label="Illustrations" />
      <figure>
        <picture>
          <source srcSet={imageUrlOf(illustration, "avif")} type="image/avif" />
          <img
            src={imageUrlOf(illustration, "webp")}
            alt={illustration.title}
            width={illustration.width}
            height={illustration.height}
            decoding="async"
            className="mx-auto max-h-[70dvh] w-auto object-contain"
          />
        </picture>
        <figcaption className="mt-6 flex items-baseline gap-4">
          <PageHeading>{illustration.title}</PageHeading>
          <span className="font-pixel text-base text-campfire">{illustration.year}</span>
        </figcaption>
      </figure>
      <nav aria-label="More illustrations" className="mt-8 flex justify-between">
        {previous ? <NeighbourLink illustration={previous} label="← Newer" /> : <span />}
        {next ? <NeighbourLink illustration={next} label="Older →" /> : <span />}
      </nav>
    </>
  );
}

export const getConfig = async () => {
  return {
    render: "static",
    staticPaths: ILLUSTRATIONS.map((illustration) => illustration.slug),
  } as const;
};
