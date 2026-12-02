import { describe, expect, it } from "vite-plus/test";
import { fitLines, wrapText } from "./wall-text-layout";

const monospaceWidth = (text: string) => text.length * 8;

describe("wrapText", () => {
  it("keeps a short line as it is", () => {
    expect(wrapText("Hello camp", 200, monospaceWidth)).toEqual(["Hello camp"]);
  });

  it("breaks between words when a line gets too wide", () => {
    expect(wrapText("one two three four", 80, monospaceWidth)).toEqual(["one two", "three four"]);
  });

  it("breaks a single word that is wider than the line", () => {
    expect(wrapText("abcdefghij", 32, monospaceWidth)).toEqual(["abcd", "efgh", "ij"]);
  });

  it("collapses repeated spaces", () => {
    expect(wrapText("a   b", 200, monospaceWidth)).toEqual(["a b"]);
  });

  it("returns no lines for empty text", () => {
    expect(wrapText("   ", 200, monospaceWidth)).toEqual([]);
  });
});

describe("fitLines", () => {
  it("wraps every paragraph and keeps them in order", () => {
    expect(fitLines(["one two", "three"], { maxWidth: 40, maxLines: 5 }, monospaceWidth)).toEqual([
      "one",
      "two",
      "three",
    ]);
  });

  it("cuts off extra lines and ends the last one with an ellipsis", () => {
    expect(
      fitLines(["aaaa", "bbbb", "cccc"], { maxWidth: 32, maxLines: 2 }, monospaceWidth),
    ).toEqual(["aaaa", "bbb…"]);
  });
});
