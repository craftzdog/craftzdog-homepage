import { LinkCard } from "../components/link-card";
import { PageHeading } from "../components/page-heading";
import { PageMeta, pageTitle } from "../components/page-meta";

const BLOGS: ReadonlyArray<{
  name: string;
  language: string;
  href: string;
  image: string;
  line: string;
}> = [
  {
    name: "Dev as Life",
    language: "English",
    href: "https://www.devas.life/",
    image: "/images/blogs/devas-life.webp",
    line: "A behind-the-scenes coding journey: weekly updates on projects, tutorials, and videos",
  },
  {
    name: "丁寧に手を抜く",
    language: "Japanese",
    href: "https://blog.craftz.dog/",
    image: "/images/blogs/teinei-ni-te-wo-nuku.webp",
    line: "My Japanese blog about working less and living well",
  },
];

export default async function BlogsPage() {
  return (
    <>
      <PageMeta title={pageTitle("Blogs")} description="My blogs in English and Japanese." />
      <PageHeading>Blogs</PageHeading>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {BLOGS.map((blog) => (
          <LinkCard
            key={blog.href}
            href={blog.href}
            title={blog.name}
            image={blog.image}
            eyebrow={blog.language}
          >
            {blog.line}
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
