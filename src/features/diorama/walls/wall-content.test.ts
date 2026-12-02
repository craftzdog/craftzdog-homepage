import { describe, expect, it } from "vite-plus/test";
import { findLinkById } from "../diorama-links";
import { wallContentFor } from "./wall-content";

describe("wallContentFor", () => {
  it("welcomes the visitor when nothing is highlighted", () => {
    const content = wallContentFor({ highlightedId: null, isTouch: false });
    expect(content.key).toBe("welcome");
    expect(content.heading).toBe("Welcome to my homepage");
    expect(content.rightText).toBe("Hover over something to see where it leads. Click to open it.");
    expect(content.thumbnailUrl).toBeNull();
  });

  it("explains taps on touch screens", () => {
    const content = wallContentFor({ highlightedId: null, isTouch: true });
    expect(content.key).toBe("welcome-touch");
    expect(content.rightText).toBe("Tap once to preview, twice to open.");
  });

  it("previews the highlighted object's page", () => {
    const works = findLinkById("works");
    const content = wallContentFor({ highlightedId: "works", isTouch: false });
    expect(content).toEqual({
      key: "works",
      heading: "Works",
      lines: works?.preview.lines,
      rightText: null,
      thumbnailUrl: "/images/thumbnails/works.png",
    });
  });

  it("falls back to the welcome for an unknown id", () => {
    expect(wallContentFor({ highlightedId: "nowhere", isTouch: false }).key).toBe("welcome");
  });
});
