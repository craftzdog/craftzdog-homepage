import { describe, expect, it } from "vite-plus/test";
import { clickPointerType, resolveSelectIntent } from "./select-intent";

describe("resolveSelectIntent", () => {
  it("opens the link at once with a mouse", () => {
    expect(
      resolveSelectIntent({ pointerType: "mouse", selectedId: "works", highlightedId: null }),
    ).toBe("open");
  });

  it("only highlights on the first tap of an object", () => {
    expect(
      resolveSelectIntent({ pointerType: "touch", selectedId: "works", highlightedId: null }),
    ).toBe("highlight");
  });

  it("opens on the second tap of the same object", () => {
    expect(
      resolveSelectIntent({ pointerType: "touch", selectedId: "works", highlightedId: "works" }),
    ).toBe("open");
  });

  it("moves the highlight when another object is tapped", () => {
    expect(
      resolveSelectIntent({ pointerType: "touch", selectedId: "blogs", highlightedId: "works" }),
    ).toBe("highlight");
  });

  it("treats a pen like a mouse", () => {
    expect(
      resolveSelectIntent({ pointerType: "pen", selectedId: "works", highlightedId: null }),
    ).toBe("open");
  });
});

describe("clickPointerType", () => {
  it("trusts the pointer that went down, since iOS Safari reports a tap's click as a mouse", () => {
    expect(clickPointerType({ pointerType: "mouse" }, "touch")).toBe("touch");
  });

  it("uses the click's own pointer type when no pointer went down", () => {
    expect(clickPointerType({ pointerType: "pen" }, null)).toBe("pen");
  });

  it("assumes a mouse when nothing is known", () => {
    expect(clickPointerType({}, null)).toBe("mouse");
    expect(clickPointerType({ pointerType: "" }, null)).toBe("mouse");
  });
});
