import { PagePlaceholder } from "../components/page-placeholder";

export default async function AboutPage() {
  return (
    <>
      <title>About me - Takuya Matsuyama</title>
      <PagePlaceholder
        heading="About me"
        summary="Intro, bio, what I love, links to me on the web, and the newsletter. Coming soon."
      />
    </>
  );
}

export const getConfig = async () => {
  return {
    render: "static",
  } as const;
};
