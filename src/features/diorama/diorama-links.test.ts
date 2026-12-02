import { describe, expect, it } from "vite-plus/test";
import { DIORAMA_LINKS, findLinkForNodeName } from "./diorama-links";

describe("DIORAMA_LINKS", () => {
  it("lists the destinations in the order of the Index page table", () => {
    expect(DIORAMA_LINKS.map((link) => link.label)).toEqual([
      "About me",
      "Works",
      "Videos",
      "Blogs",
      "Illustrations",
      "Store",
      "Uses",
    ]);
  });

  it("opens only the external links in a new tab", () => {
    const external = DIORAMA_LINKS.filter((link) => link.opensInNewTab).map((link) => link.href);
    expect(external).toEqual(["https://store.craftz.dog/", "https://uses.craftz.dog/"]);
  });
});

describe("findLinkForNodeName", () => {
  it.each([
    ["dog", "/about"],
    ["stump_notebook", "/works"],
    ["photo_camera", "/videos"],
    ["kettle", "/blogs"],
    ["fire_stones", "/blogs"],
    ["painting", "/illustrations"],
    ["easel", "/illustrations"],
    ["lantern_glass", "https://store.craftz.dog/"],
    ["backpack", "https://uses.craftz.dog/"],
  ])("maps %s to %s", (nodeName, href) => {
    expect(findLinkForNodeName(nodeName)?.href).toBe(href);
  });

  it.each(["chair", "tree_0", "bush_3", "terrain", "smoke_4"])(
    "leaves %s unclickable",
    (nodeName) => {
      expect(findLinkForNodeName(nodeName)).toBeUndefined();
    },
  );
});

describe("link previews", () => {
  it.each(DIORAMA_LINKS.map((link) => [link.label, link] as const))(
    "%s has two to four preview lines and a thumbnail",
    (_label, link) => {
      expect(link.preview.lines.length).toBeGreaterThanOrEqual(2);
      expect(link.preview.lines.length).toBeLessThanOrEqual(4);
      expect(link.preview.thumbnailUrl).toBe(`/images/thumbnails/${link.id}.png`);
    },
  );
});
