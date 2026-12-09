import { describe, expect, it } from "vite-plus/test";
import { ILLUSTRATIONS, neighboursOf } from "./illustrations";

describe("ILLUSTRATIONS", () => {
  it("lists every illustration from the README, newest post first", () => {
    expect(ILLUSTRATIONS).toHaveLength(27);
    expect(ILLUSTRATIONS[0]?.slug).toBe("a-dog-hacking-at-a-garage");
  });

  it("gives every illustration a unique slug", () => {
    expect(new Set(ILLUSTRATIONS.map((illustration) => illustration.slug)).size).toBe(27);
  });
});

describe("neighboursOf", () => {
  it("has no previous illustration for the first", () => {
    const { previous, next } = neighboursOf("a-dog-hacking-at-a-garage");
    expect(previous).toBeNull();
    expect(next?.slug).toBe("kanae");
  });

  it("has both neighbours in the middle", () => {
    const { previous, next } = neighboursOf("kanae");
    expect(previous?.slug).toBe("a-dog-hacking-at-a-garage");
    expect(next?.slug).toBe("a-kind-of-line");
  });

  it("has no next illustration for the last", () => {
    expect(neighboursOf("happa-leaf").next).toBeNull();
  });
});
