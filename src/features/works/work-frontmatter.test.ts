import { describe, expect, it } from "vite-plus/test";
import { parseWorkFrontmatter } from "./work-frontmatter";

const minimal = {
  title: "Inkdrop",
  years: "2016-",
  group: "works",
  order: 1,
  summary: "A Markdown note app",
  thumbnail: "/images/works/inkdrop_eyecatch.webp",
  facts: [{ label: "Website", text: "https://www.inkdrop.app/", href: "https://www.inkdrop.app/" }],
  screenshots: ["/images/works/inkdrop_01.webp"],
};

describe("parseWorkFrontmatter", () => {
  it("reads a work with only the required fields", () => {
    expect(parseWorkFrontmatter("inkdrop", minimal)).toEqual({
      ...minimal,
      cardTitle: "Inkdrop",
      icon: null,
      appStore: null,
      video: null,
      mediaCoverage: [],
      reviews: [],
    });
  });

  it("keeps the optional fields a work has", () => {
    const work = parseWorkFrontmatter("menkiki", {
      ...minimal,
      title: "Menkiki (麺利き)",
      cardTitle: "Menkiki",
      video: { provider: "vimeo", id: "146373709" },
      mediaCoverage: [{ outlet: "Gigazine", title: "An article", href: "https://gigazine.net/" }],
      reviews: [{ title: "便利", reviewer: "Masaki4さん", text: "普通CDDBというと…" }],
    });
    expect(work.cardTitle).toBe("Menkiki");
    expect(work.video).toEqual({ provider: "vimeo", id: "146373709" });
    expect(work.mediaCoverage).toHaveLength(1);
    expect(work.reviews).toHaveLength(1);
  });

  it("names the work and the field when a required field is missing", () => {
    expect(() => parseWorkFrontmatter("broken", { ...minimal, summary: undefined })).toThrow(
      'Work "broken": "summary" must be a string',
    );
  });

  it("rejects an unknown group", () => {
    expect(() => parseWorkFrontmatter("broken", { ...minimal, group: "misc" })).toThrow(
      'Work "broken": "group" must be one of works, collaborations, old',
    );
  });

  it("rejects an unknown video provider", () => {
    expect(() =>
      parseWorkFrontmatter("broken", { ...minimal, video: { provider: "dailymotion", id: "x" } }),
    ).toThrow('Work "broken": "video.provider" must be one of youtube, vimeo');
  });
});
