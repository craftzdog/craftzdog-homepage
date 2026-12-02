import illustrations from "../../content/illustrations.json";

/** One illustration, as `scripts/build-images.ts` lists it. */
export type Illustration = {
  slug: string;
  /** The original title, as written in `resources/illusts/README.md` */
  title: string;
  year: number;
  /** The size of the large image */
  width: number;
  height: number;
};

/** Every illustration, newest post first. */
export const ILLUSTRATIONS: ReadonlyArray<Illustration> = illustrations;

const IMAGE_DIRECTORY = "/images/illustrations";

/** The large image's URL, in AVIF or its WebP fallback. */
export function imageUrlOf(illustration: Illustration, format: "avif" | "webp"): string {
  return `${IMAGE_DIRECTORY}/${illustration.slug}.${format}`;
}

/** The square thumbnail's URL. */
export function thumbnailUrlOf(illustration: Illustration): string {
  return `${IMAGE_DIRECTORY}/${illustration.slug}-thumb.webp`;
}

/** The illustration with the given slug, or `undefined` for an unknown slug. */
export function findIllustration(slug: string): Illustration | undefined {
  return ILLUSTRATIONS.find((illustration) => illustration.slug === slug);
}

/** The illustrations before and after one, in the grid's order. */
export type IllustrationNeighbours = {
  previous: Illustration | null;
  next: Illustration | null;
};

/** The illustrations before and after the one with the given slug. */
export function neighboursOf(slug: string): IllustrationNeighbours {
  const index = ILLUSTRATIONS.findIndex((illustration) => illustration.slug === slug);
  return {
    previous: ILLUSTRATIONS[index - 1] ?? null,
    next: index === -1 ? null : (ILLUSTRATIONS[index + 1] ?? null),
  };
}
