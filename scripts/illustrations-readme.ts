/** One row of `resources/illusts/README.md`. */
export type IllustrationSource = {
  fileName: string;
  /** The file name without its number prefix and extension, used in URLs */
  slug: string;
  title: string;
  year: number;
};

const TABLE_ROW = /^\|\s*`(?<fileName>[^`]+)`\s*\|(?<title>[^|]+)\|\s*(?<year>\d{4})\s*\|/u;
const NUMBER_PREFIX_AND_EXTENSION = /^\d+-|\.[a-z]+$/gu;

/** Reads the illustrations table of `resources/illusts/README.md`, in its order. */
export function parseIllustrationsReadme(markdown: string): ReadonlyArray<IllustrationSource> {
  return markdown.split("\n").flatMap((line) => {
    const groups = TABLE_ROW.exec(line)?.groups;
    if (!groups?.fileName || !groups.title || !groups.year) {
      return [];
    }
    return [
      {
        fileName: groups.fileName,
        slug: groups.fileName.replaceAll(NUMBER_PREFIX_AND_EXTENSION, ""),
        title: groups.title.replaceAll(/^ +| +$/gu, ""),
        year: Number(groups.year),
      },
    ];
  });
}
