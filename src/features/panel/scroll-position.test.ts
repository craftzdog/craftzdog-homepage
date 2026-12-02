import { describe, expect, it } from "vite-plus/test";
import { hasMoreBelow } from "./scroll-position";

describe("hasMoreBelow", () => {
  it("is false when the content fits", () => {
    expect(hasMoreBelow({ scrollTop: 0, clientHeight: 500, scrollHeight: 500 })).toBe(false);
  });

  it("is true while content is hidden below", () => {
    expect(hasMoreBelow({ scrollTop: 0, clientHeight: 500, scrollHeight: 900 })).toBe(true);
  });

  it("is false at the bottom, allowing for sub-pixel rounding", () => {
    expect(hasMoreBelow({ scrollTop: 399.5, clientHeight: 500, scrollHeight: 900 })).toBe(false);
  });
});
