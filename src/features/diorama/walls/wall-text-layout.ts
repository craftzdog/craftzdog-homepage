/** Measures the drawn width of a piece of text, e.g. with `CanvasRenderingContext2D.measureText`. */
export type MeasureText = (text: string) => number;

const ELLIPSIS = "…";

const breakLongWord = (word: string, maxWidth: number, measure: MeasureText): Array<string> => {
  const pieces: Array<string> = [];
  let piece = "";
  for (const character of word) {
    if (piece && measure(piece + character) > maxWidth) {
      pieces.push(piece);
      piece = character;
    } else {
      piece += character;
    }
  }
  return piece ? [...pieces, piece] : pieces;
};

/**
 * Wraps text into lines no wider than `maxWidth`, breaking between words, and inside a
 * word only when the word alone is too wide.
 */
export function wrapText(text: string, maxWidth: number, measure: MeasureText): Array<string> {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: Array<string> = [];
  for (const word of words) {
    const lastIndex = lines.length - 1;
    const current = lines[lastIndex];
    if (current && measure(`${current} ${word}`) <= maxWidth) {
      lines[lastIndex] = `${current} ${word}`;
    } else {
      lines.push(...breakLongWord(word, maxWidth, measure));
    }
  }
  return lines;
}

type FitOptions = {
  maxWidth: number;
  maxLines: number;
};

const withEllipsis = (line: string, maxWidth: number, measure: MeasureText): string => {
  let shortened = line;
  while (shortened && measure(shortened + ELLIPSIS) > maxWidth) {
    shortened = shortened.slice(0, -1);
  }
  return shortened.trimEnd() + ELLIPSIS;
};

/**
 * Wraps each paragraph and keeps at most `maxLines` lines in total. When text is cut off,
 * the last line ends with an ellipsis.
 */
export function fitLines(
  paragraphs: ReadonlyArray<string>,
  { maxWidth, maxLines }: FitOptions,
  measure: MeasureText,
): Array<string> {
  const lines = paragraphs.flatMap((paragraph) => wrapText(paragraph, maxWidth, measure));
  if (lines.length <= maxLines) {
    return lines;
  }
  const kept = lines.slice(0, maxLines);
  const lastLine = kept.at(-1) ?? "";
  return [...kept.slice(0, -1), withEllipsis(lastLine, maxWidth, measure)];
}
