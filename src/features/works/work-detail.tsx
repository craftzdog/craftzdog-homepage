import { ExternalLink } from "../../components/external-link";
import { MDX_COMPONENTS } from "../../components/mdx-components";
import { PageHeading, SectionHeading } from "../../components/page-heading";
import { TEXT_LINK_CLASS_NAME } from "../../components/text-link";
import type { MediaArticle, UserReview, WorkFact, WorkVideo } from "./work-frontmatter";
import type { Work } from "./works";

const embedUrlOf = (video: WorkVideo) =>
  video.provider === "youtube"
    ? `https://www.youtube-nocookie.com/embed/${video.id}`
    : `https://player.vimeo.com/video/${video.id}`;

const Title = ({ work }: { work: Work }) => (
  <header className="mb-6 flex items-center gap-4">
    {work.icon && (
      <img
        src={work.icon}
        alt=""
        width={32}
        height={32}
        className="size-8 [image-rendering:pixelated]"
      />
    )}
    <PageHeading>{work.title}</PageHeading>
    <span className="shrink-0 bg-night-sky px-2 py-0.5 font-pixel text-base text-campfire">
      {work.years}
    </span>
  </header>
);

const Facts = ({
  facts,
  appStore,
}: {
  facts: ReadonlyArray<WorkFact>;
  appStore: string | null;
}) => (
  <section className="my-6">
    <dl className="space-y-2">
      {facts.map((fact) => (
        <div key={`${fact.label}-${fact.text}`} className="sm:flex sm:gap-4">
          <dt className="shrink-0 font-pixel text-base text-stone-400 sm:w-36 sm:pt-0.5">
            {fact.label}
          </dt>
          <dd className="text-stone-200">
            {fact.href ? (
              <ExternalLink href={fact.href} className={TEXT_LINK_CLASS_NAME}>
                {fact.text}
              </ExternalLink>
            ) : (
              fact.text
            )}
          </dd>
        </div>
      ))}
    </dl>
    {appStore && (
      <ExternalLink href={appStore} className="mt-4 inline-block">
        <img src="/images/works/appstore.webp" alt="Download on App Store" className="h-10" />
      </ExternalLink>
    )}
  </section>
);

const Video = ({ video, title }: { video: WorkVideo; title: string }) => (
  <iframe
    src={embedUrlOf(video)}
    title={`${title} video`}
    loading="lazy"
    allow="encrypted-media; fullscreen; picture-in-picture"
    allowFullScreen
    className="my-6 aspect-video w-full border-0"
  />
);

const MediaCoverage = ({ articles }: { articles: ReadonlyArray<MediaArticle> }) => (
  <section>
    <SectionHeading>Media coverage</SectionHeading>
    <ul className="list-disc space-y-1 pl-5 text-stone-200">
      {articles.map((article) => (
        <li key={article.href}>
          <ExternalLink href={article.href} className={TEXT_LINK_CLASS_NAME}>
            {article.outlet}: {article.title}
          </ExternalLink>
        </li>
      ))}
    </ul>
  </section>
);

const Reviews = ({ reviews }: { reviews: ReadonlyArray<UserReview> }) => (
  <section>
    <SectionHeading>User reviews from Vector</SectionHeading>
    <ul className="space-y-4">
      {reviews.map((review) => (
        <li key={review.reviewer} className="border-l-4 border-night-sky pl-4 text-stone-200">
          <p className="font-bold text-stone-50">
            {review.title} <span className="font-normal text-stone-400">- {review.reviewer}</span>
          </p>
          <p className="mt-1 leading-relaxed">{review.text}</p>
        </li>
      ))}
    </ul>
  </section>
);

const Screenshots = ({
  screenshots,
  title,
}: {
  screenshots: ReadonlyArray<string>;
  title: string;
}) => (
  <section className="mt-10 space-y-6">
    {screenshots.map((src, index) => (
      <img
        key={src}
        src={src}
        alt={`${title}, screenshot ${index + 1}`}
        loading="lazy"
        decoding="async"
        className="w-full"
      />
    ))}
  </section>
);

/** One work's page: title and years, description, facts, video, coverage and screenshots. */
export const WorkDetail = ({ work }: { work: Work }) => {
  const { Content } = work;
  return (
    <article>
      <Title work={work} />
      <Content components={MDX_COMPONENTS} />
      <Facts facts={work.facts} appStore={work.appStore} />
      {work.video && <Video video={work.video} title={work.title} />}
      {work.mediaCoverage.length > 0 && <MediaCoverage articles={work.mediaCoverage} />}
      {work.reviews.length > 0 && <Reviews reviews={work.reviews} />}
      <Screenshots screenshots={work.screenshots} title={work.cardTitle} />
    </article>
  );
};
