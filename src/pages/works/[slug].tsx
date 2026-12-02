import { BackLink } from "../../components/back-link";
import { PageMeta, pageTitle } from "../../components/page-meta";
import { WorkDetail } from "../../features/works/work-detail";
import { findWork, WORKS } from "../../features/works/works";

type WorkPageProps = { slug: string };

export default async function WorkPage({ slug }: WorkPageProps) {
  const work = findWork(slug);
  if (!work) {
    throw new Error(`No work with the slug "${slug}"`);
  }
  return (
    <>
      <PageMeta
        title={pageTitle(work.title)}
        description={work.summary}
        socialImage={work.thumbnail}
      />
      <BackLink href="/works" label="Works" />
      <WorkDetail work={work} />
    </>
  );
}

export const getConfig = async () => {
  return {
    render: "static",
    staticPaths: WORKS.map((work) => work.slug),
  } as const;
};
