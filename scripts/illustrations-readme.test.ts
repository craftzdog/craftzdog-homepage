import { describe, expect, it } from "vite-plus/test";
import { parseIllustrationsReadme } from "./illustrations-readme";

const README = `# Illustrations

| File | Original title | Year | Source | Tumblr post |
| --- | --- | --- | --- | --- |
| \`01-a-dog-hacking-at-a-garage.jpg\` | A dog hacking at a garage  | 2019 | \`2019/a.jpg\` | [1](https://example.com/1) |
| \`02-kanae.jpg\`                     | 叶え                       | 2015 | \`2015/b.jpg\` | [2](https://example.com/2) |
| \`18-boku-utau-kimino-tame.jpg\`     | ぼく　うたう　きみの　ため | 2008 | \`c.jpg\` | [3](https://example.com/3) |
`;

describe("parseIllustrationsReadme", () => {
  const illustrations = parseIllustrationsReadme(README);

  it("reads one illustration per table row, in the README's order", () => {
    expect(illustrations.map((illustration) => illustration.fileName)).toEqual([
      "01-a-dog-hacking-at-a-garage.jpg",
      "02-kanae.jpg",
      "18-boku-utau-kimino-tame.jpg",
    ]);
  });

  it("makes the slug from the file name without its number and extension", () => {
    expect(illustrations[0]?.slug).toBe("a-dog-hacking-at-a-garage");
    expect(illustrations[1]?.slug).toBe("kanae");
  });

  it("keeps the original title as written, Japanese spaces included", () => {
    expect(illustrations[1]?.title).toBe("叶え");
    expect(illustrations[2]?.title).toBe("ぼく　うたう　きみの　ため");
  });

  it("reads the year as a number", () => {
    expect(illustrations[0]?.year).toBe(2019);
  });
});
