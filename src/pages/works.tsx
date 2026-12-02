import { PagePlaceholder } from "../components/page-placeholder";

export default async function WorksPage() {
  return (
    <>
      <title>Works - Takuya Matsuyama</title>
      <PagePlaceholder
        heading="Works"
        summary="My apps and projects, collaborations, and old works. Coming soon."
      />
    </>
  );
}

export const getConfig = async () => {
  return {
    render: "static",
  } as const;
};
