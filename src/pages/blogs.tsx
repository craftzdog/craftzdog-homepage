import { PagePlaceholder } from "../components/page-placeholder";

export default async function BlogsPage() {
  return (
    <>
      <title>Blogs - Takuya Matsuyama</title>
      <PagePlaceholder heading="Blogs" summary="My blogs in English and Japanese. Coming soon." />
    </>
  );
}

export const getConfig = async () => {
  return {
    render: "static",
  } as const;
};
