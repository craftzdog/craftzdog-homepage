import { LinkCard } from "../components/link-card";
import { PageHeading } from "../components/page-heading";
import { PageMeta, pageTitle } from "../components/page-meta";

const CHANNELS: ReadonlyArray<{ name: string; href: string; image: string; line: string }> = [
  {
    name: "Dev as Life",
    href: "https://www.youtube.com/devaslife",
    image: "/images/links/devaslife.webp",
    line: "My YouTube channel (>200k subs)",
  },
  {
    name: "Takuya Matsuyama (craftzdog)",
    href: "https://www.youtube.com/@craftzdog",
    image: "/images/links/craftzdog.webp",
    line: "Dev vlogs, where I more casually share tips and workflows, and Inkdrop's release notes",
  },
];

export default async function VideosPage() {
  return (
    <>
      <PageMeta
        title={pageTitle("Videos")}
        description="My YouTube channels about coding, tools and indie app development."
      />
      <PageHeading>Videos</PageHeading>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {CHANNELS.map((channel) => (
          <LinkCard
            key={channel.href}
            href={channel.href}
            title={channel.name}
            image={channel.image}
          >
            {channel.line}
          </LinkCard>
        ))}
      </div>
    </>
  );
}

export const getConfig = async () => {
  return {
    render: "static",
  } as const;
};
