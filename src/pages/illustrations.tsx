import { PagePlaceholder } from "../components/page-placeholder";

export default async function IllustrationsPage() {
  return (
    <>
      <title>Illustrations - Takuya Matsuyama</title>
      <PagePlaceholder
        heading="Illustrations"
        summary="Drawings I made over the years. Coming soon."
      />
    </>
  );
}

export const getConfig = async () => {
  return {
    render: "static",
  } as const;
};
