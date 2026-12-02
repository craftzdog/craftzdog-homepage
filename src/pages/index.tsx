import { PageMeta } from "../components/page-meta";
import { DioramaTextLinks } from "../features/diorama/diorama-text-links";

export default async function HomePage() {
  return (
    <>
      <PageMeta title="Takuya Matsuyama" description="Takuya's homepage" />
      <DioramaTextLinks />
    </>
  );
}

export const getConfig = async () => {
  return {
    render: "static",
  } as const;
};
