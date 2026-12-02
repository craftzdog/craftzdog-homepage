import { DioramaGuideButton } from "../features/diorama/diorama-guide-button";
import { DioramaTextLinks } from "../features/diorama/diorama-text-links";

export default async function HomePage() {
  const data = await getData();

  return (
    <>
      <title>{data.title}</title>
      <meta property="og:title" content={data.title} />
      <meta property="og:image" content={data.socialImage} />
      <meta name="twitter:card" content="summary_large_image" />
      <DioramaTextLinks />
      <DioramaGuideButton />
    </>
  );
}

const getData = async () => {
  const data = {
    title: "Takuya Matsuyama",
    socialImage: "https://www.craftz.dog/images/diorama-card.jpg",
  };

  return data;
};

export const getConfig = async () => {
  return {
    render: "static",
  } as const;
};
