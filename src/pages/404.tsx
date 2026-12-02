import { PageHeading } from "../components/page-heading";
import { PageMeta, pageTitle } from "../components/page-meta";
import { TextLink } from "../components/text-link";

export default async function NotFoundPage() {
  return (
    <>
      <PageMeta
        title={pageTitle("Not found")}
        description="The page you're looking for was not found."
      />
      <PageHeading>Not found</PageHeading>
      <p className="mt-4 text-stone-300">{"The page you're looking for was not found."}</p>
      <p className="mt-6">
        <TextLink href="/">Return to home</TextLink>
      </p>
    </>
  );
}

export const getConfig = async () => {
  return {
    render: "static",
  } as const;
};
