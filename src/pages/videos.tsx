import { PagePlaceholder } from "../components/page-placeholder";

export default async function VideosPage() {
  return (
    <>
      <title>Videos - Takuya Matsuyama</title>
      <PagePlaceholder heading="Videos" summary="My YouTube channels. Coming soon." />
    </>
  );
}

export const getConfig = async () => {
  return {
    render: "static",
  } as const;
};
