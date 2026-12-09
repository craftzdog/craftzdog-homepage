import { LinkCard } from "../../components/link-card";
import { PageHeading } from "../../components/page-heading";
import { PageMeta, pageTitle } from "../../components/page-meta";
import { WORK_GROUPS, WORKS } from "../../features/works/works";

export default async function WorksPage() {
  return (
    <>
      <PageMeta
        title={pageTitle("Works")}
        description="Apps, tools and websites I've made, from Inkdrop to my first Windows freeware."
      />
      {WORK_GROUPS.map(({ group, heading }, index) => (
        <section key={group} className={index > 0 ? "mt-10 border-t-4 border-night-sky pt-8" : ""}>
          {index === 0 ? (
            <PageHeading>{heading}</PageHeading>
          ) : (
            <h2 className="text-3xl font-bold tracking-tight text-stone-50">{heading}</h2>
          )}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WORKS.filter((work) => work.group === group).map((work) => (
              <LinkCard
                key={work.slug}
                href={`/works/${work.slug}`}
                title={work.cardTitle}
                image={work.thumbnail}
              >
                {work.summary}
              </LinkCard>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

export const getConfig = async () => {
  return {
    render: "static",
  } as const;
};
