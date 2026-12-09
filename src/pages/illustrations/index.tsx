import { Link } from "waku";
import { PageHeading } from "../../components/page-heading";
import { PageMeta, pageTitle } from "../../components/page-meta";
import { toRouteHref } from "../../features/diorama/route-href";
import { ILLUSTRATIONS, thumbnailUrlOf } from "../../features/illustrations/illustrations";

export default async function IllustrationsPage() {
  return (
    <>
      <PageMeta
        title={pageTitle("Illustrations")}
        description="Drawings I made from 2006 to 2019."
      />
      <PageHeading>Illustrations</PageHeading>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {ILLUSTRATIONS.map((illustration) => (
          <li key={illustration.slug}>
            <Link
              to={toRouteHref(`/illustrations/${illustration.slug}`)}
              className="group block border-2 border-night-sky outline-none hover:border-campfire focus-visible:border-campfire"
            >
              <img
                src={thumbnailUrlOf(illustration)}
                alt={illustration.title}
                width={480}
                height={480}
                loading="lazy"
                decoding="async"
                className="aspect-square w-full object-cover"
              />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export const getConfig = async () => {
  return {
    render: "static",
  } as const;
};
