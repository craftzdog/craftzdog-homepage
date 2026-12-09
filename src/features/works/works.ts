import type { MDXContent } from "mdx/types";
import { parseWorkFrontmatter, type WorkFrontmatter, type WorkGroup } from "./work-frontmatter";

type WorkModule = { default: MDXContent; frontmatter: unknown };

/** One work: its frontmatter, its slug, and its MDX body. */
export type Work = WorkFrontmatter & { slug: string; Content: MDXContent };

const workModules = import.meta.glob<WorkModule>("../../content/works/*.mdx", { eager: true });

const slugOf = (path: string) => path.slice(path.lastIndexOf("/") + 1, -".mdx".length);

/** Every work in `src/content/works/`, in the order of the Works list. */
export const WORKS: ReadonlyArray<Work> = Object.entries(workModules)
  .map(([path, module]) => {
    const slug = slugOf(path);
    return { ...parseWorkFrontmatter(slug, module.frontmatter), slug, Content: module.default };
  })
  .toSorted((a, b) => a.order - b.order);

/** The Works list's sections, in order. */
export const WORK_GROUPS: ReadonlyArray<{ group: WorkGroup; heading: string }> = [
  { group: "works", heading: "Works" },
  { group: "collaborations", heading: "Collaborations" },
  { group: "old", heading: "Old works" },
];

/** The work with the given slug, or `undefined` for an unknown slug. */
export function findWork(slug: string): Work | undefined {
  return WORKS.find((work) => work.slug === slug);
}
