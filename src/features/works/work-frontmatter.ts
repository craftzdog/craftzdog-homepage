/** Which part of the Works page a work is listed in. */
export type WorkGroup = "works" | "collaborations" | "old";

/** A label and value on a work's page, such as "Platform: iOS"; the value may be a link. */
export type WorkFact = { label: string; text: string; href: string | null };

export type WorkVideo = { provider: "youtube" | "vimeo"; id: string };

export type MediaArticle = { outlet: string; title: string; href: string };

export type UserReview = { title: string; reviewer: string; text: string };

/** The frontmatter of one `src/content/works/<slug>.mdx` file. */
export type WorkFrontmatter = {
  /** The title on the work's own page */
  title: string;
  /** The title on the Works list, when it is shorter than `title` */
  cardTitle: string;
  /** When the work was made, such as "2016-" or "2005-2008" */
  years: string;
  group: WorkGroup;
  /** Position on the Works list, counted across all groups */
  order: number;
  /** The one-line description on the Works list */
  summary: string;
  thumbnail: string;
  icon: string | null;
  facts: ReadonlyArray<WorkFact>;
  /** The work's App Store page, shown as a badge */
  appStore: string | null;
  video: WorkVideo | null;
  mediaCoverage: ReadonlyArray<MediaArticle>;
  reviews: ReadonlyArray<UserReview>;
  screenshots: ReadonlyArray<string>;
};

const GROUPS: ReadonlyArray<WorkGroup> = ["works", "collaborations", "old"];
const VIDEO_PROVIDERS: ReadonlyArray<WorkVideo["provider"]> = ["youtube", "vimeo"];

/**
 * A part of the frontmatter as YAML gives it. Its fields are typed as they should be, but
 * nothing has checked them yet: read them only through the reader's checks.
 */
type Unchecked<T> = { readonly [Key in keyof T]?: T[Key] };

const createReader = (slug: string) => {
  const fail = (path: string, expectation: string): never => {
    throw new Error(`Work "${slug}": "${path}" ${expectation}`);
  };
  const mapping = <T>(value: unknown, path: string): Unchecked<T> =>
    typeof value === "object" && value !== null && !Array.isArray(value)
      ? value
      : fail(path, "must be a mapping");
  const string = (value: unknown, path: string): string =>
    typeof value === "string" && value !== "" ? value : fail(path, "must be a string");
  const optionalString = (value: unknown, path: string): string | null =>
    value === undefined ? null : string(value, path);
  const number = (value: unknown, path: string): number =>
    typeof value === "number" ? value : fail(path, "must be a number");
  const oneOf = <T extends string>(value: unknown, choices: ReadonlyArray<T>, path: string): T =>
    choices.find((choice) => choice === value) ??
    fail(path, `must be one of ${choices.join(", ")}`);
  const list = <T>(
    value: unknown,
    path: string,
    readItem: (item: unknown, itemPath: string) => T,
  ) =>
    Array.isArray(value)
      ? value.map((item: unknown, index) => readItem(item, `${path}[${index}]`))
      : value === undefined
        ? []
        : fail(path, "must be a list");
  return { mapping, string, optionalString, number, oneOf, list };
};

/**
 * Checks a work's frontmatter and fills in the optional fields, so a typo in a content
 * file stops the build with the work and the field named.
 *
 * @throws Error when a field is missing or has the wrong type
 */
export function parseWorkFrontmatter(slug: string, frontmatter: unknown): WorkFrontmatter {
  const read = createReader(slug);
  const work = read.mapping<WorkFrontmatter>(frontmatter, "frontmatter");
  const title = read.string(work.title, "title");
  const readVideo = (value: unknown): WorkVideo => {
    const video = read.mapping<WorkVideo>(value, "video");
    return {
      provider: read.oneOf(video.provider, VIDEO_PROVIDERS, "video.provider"),
      id: read.string(video.id, "video.id"),
    };
  };

  return {
    title,
    cardTitle: read.optionalString(work.cardTitle, "cardTitle") ?? title,
    years: read.string(work.years, "years"),
    group: read.oneOf(work.group, GROUPS, "group"),
    order: read.number(work.order, "order"),
    summary: read.string(work.summary, "summary"),
    thumbnail: read.string(work.thumbnail, "thumbnail"),
    icon: read.optionalString(work.icon, "icon"),
    facts: read.list(work.facts, "facts", (item, path) => {
      const fact = read.mapping<WorkFact>(item, path);
      return {
        label: read.string(fact.label, `${path}.label`),
        text: read.string(fact.text, `${path}.text`),
        href: read.optionalString(fact.href, `${path}.href`),
      };
    }),
    appStore: read.optionalString(work.appStore, "appStore"),
    video: work.video === undefined ? null : readVideo(work.video),
    mediaCoverage: read.list(work.mediaCoverage, "mediaCoverage", (item, path) => {
      const article = read.mapping<MediaArticle>(item, path);
      return {
        outlet: read.string(article.outlet, `${path}.outlet`),
        title: read.string(article.title, `${path}.title`),
        href: read.string(article.href, `${path}.href`),
      };
    }),
    reviews: read.list(work.reviews, "reviews", (item, path) => {
      const review = read.mapping<UserReview>(item, path);
      return {
        title: read.string(review.title, `${path}.title`),
        reviewer: read.string(review.reviewer, `${path}.reviewer`),
        text: read.string(review.text, `${path}.text`),
      };
    }),
    screenshots: read.list(work.screenshots, "screenshots", read.string),
  };
}
