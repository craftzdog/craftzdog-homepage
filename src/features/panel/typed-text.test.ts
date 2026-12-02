import { describe, expect, it } from "vite-plus/test";
import { typedLength } from "./typed-text";

const timing = { delayMs: 200, msPerCharacter: 40 };

describe("typedLength", () => {
  it("types nothing before the delay is over", () => {
    expect(typedLength(8, 0, timing)).toBe(0);
    expect(typedLength(8, 199, timing)).toBe(0);
  });

  it("types one character every interval after the delay", () => {
    expect(typedLength(8, 200, timing)).toBe(1);
    expect(typedLength(8, 239, timing)).toBe(1);
    expect(typedLength(8, 240, timing)).toBe(2);
  });

  it("stops at the end of the text", () => {
    expect(typedLength(8, 10_000, timing)).toBe(8);
  });
});
