import type { WallContent } from "./wall-content";
import { fitLines, type MeasureText } from "./wall-text-layout";

/** The pixel size of each wall's canvas: 16 px text on this grid reads as chunky pixel type. */
export const WALL_CANVAS_WIDTH = 256;

const FONT_FAMILY = '"DotGothic16"';
const HEADING_SIZE = 32;
const BODY_SIZE = 16;
const HEADING_LINE_HEIGHT = 36;
const BODY_LINE_HEIGHT = 22;
const PADDING = 16;
const GRID_STEP = 16;
const MAX_HEADING_LINES = 2;
const MAX_BODY_LINES = 6;
const THUMBNAIL_PIXELS_ACROSS = 48;
const THUMBNAIL_BRIGHTNESS = 0.65;

const HOLOGRAM_CYAN = "#7df9ff";
const GRID_COLOR = "rgba(125, 249, 255, 0.07)";
const FRAME_COLOR = "rgba(125, 249, 255, 0.35)";
const SCANLINE_SHADE = "rgba(0, 0, 0, 0.35)";

/** The font every wall is drawn with, for `document.fonts.load`. */
export const WALL_FONT = `${BODY_SIZE}px ${FONT_FAMILY}`;

/** The canvas height that keeps a wall's pixels square. */
export function wallCanvasHeight(wallWidth: number, wallHeight: number): number {
  return Math.round((WALL_CANVAS_WIDTH * wallHeight) / wallWidth);
}

const measureWith =
  (context: CanvasRenderingContext2D): MeasureText =>
  (text) =>
    context.measureText(text).width;

const clearToBlack = (context: CanvasRenderingContext2D) => {
  const { width, height } = context.canvas;
  context.clearRect(0, 0, width, height);
  context.fillStyle = "#000";
  context.fillRect(0, 0, width, height);
};

/** Draws a wall's frame and faint grid, which stay put while the content changes. */
export function drawWallBackdrop(context: CanvasRenderingContext2D): void {
  const { width, height } = context.canvas;
  clearToBlack(context);
  context.fillStyle = GRID_COLOR;
  for (let x = GRID_STEP; x < width; x += GRID_STEP) {
    context.fillRect(x, 0, 1, height);
  }
  for (let y = GRID_STEP; y < height; y += GRID_STEP) {
    context.fillRect(0, y, width, 1);
  }
  context.strokeStyle = FRAME_COLOR;
  context.lineWidth = 2;
  context.strokeRect(1, 1, width - 2, height - 2);
}

const shadeScanlines = (context: CanvasRenderingContext2D) => {
  const { width, height } = context.canvas;
  context.fillStyle = SCANLINE_SHADE;
  for (let y = 1; y < height; y += 2) {
    context.fillRect(0, y, width, 1);
  }
};

const drawTextBlock = (
  context: CanvasRenderingContext2D,
  lines: ReadonlyArray<string>,
  { top, size, lineHeight }: { top: number; size: number; lineHeight: number },
) => {
  context.font = `${size}px ${FONT_FAMILY}`;
  context.fillStyle = HOLOGRAM_CYAN;
  context.textBaseline = "top";
  lines.forEach((line, index) => {
    context.fillText(line, PADDING, top + index * lineHeight);
  });
  return top + lines.length * lineHeight;
};

/** Draws the left wall: the heading in large pixel type, then the short lines. */
export function drawLeftWall(context: CanvasRenderingContext2D, content: WallContent): void {
  const maxWidth = context.canvas.width - PADDING * 2;
  clearToBlack(context);
  context.font = `${HEADING_SIZE}px ${FONT_FAMILY}`;
  const headingLines = fitLines(
    [content.heading],
    { maxWidth, maxLines: MAX_HEADING_LINES },
    measureWith(context),
  );
  const bodyTop = drawTextBlock(context, headingLines, {
    top: PADDING,
    size: HEADING_SIZE,
    lineHeight: HEADING_LINE_HEIGHT,
  });
  context.font = `${BODY_SIZE}px ${FONT_FAMILY}`;
  const bodyLines = fitLines(
    content.lines,
    { maxWidth, maxLines: MAX_BODY_LINES },
    measureWith(context),
  );
  drawTextBlock(context, bodyLines, {
    top: bodyTop + BODY_LINE_HEIGHT,
    size: BODY_SIZE,
    lineHeight: BODY_LINE_HEIGHT,
  });
  shadeScanlines(context);
}

const drawPixelatedImage = (context: CanvasRenderingContext2D, image: HTMLImageElement) => {
  const pixelsDown = Math.max(
    1,
    Math.round((THUMBNAIL_PIXELS_ACROSS * image.naturalHeight) / image.naturalWidth),
  );
  const small = document.createElement("canvas");
  small.width = THUMBNAIL_PIXELS_ACROSS;
  small.height = pixelsDown;
  small.getContext("2d")?.drawImage(image, 0, 0, small.width, small.height);

  const { width, height } = context.canvas;
  const scale = Math.floor(
    Math.min((width - PADDING * 2) / small.width, (height - PADDING * 2) / small.height),
  );
  const drawnWidth = small.width * scale;
  const drawnHeight = small.height * scale;
  const left = Math.round((width - drawnWidth) / 2);
  const top = PADDING;
  context.imageSmoothingEnabled = false;
  context.globalAlpha = THUMBNAIL_BRIGHTNESS;
  context.drawImage(small, left, top, drawnWidth, drawnHeight);
  context.globalAlpha = 1;
  context.strokeStyle = HOLOGRAM_CYAN;
  context.lineWidth = 2;
  context.strokeRect(left - 3, top - 3, drawnWidth + 6, drawnHeight + 6);
};

/** Draws the right wall: the pixelated thumbnail, or the text when there is none. */
export function drawRightWall(
  context: CanvasRenderingContext2D,
  content: WallContent,
  thumbnail: HTMLImageElement | undefined,
): void {
  clearToBlack(context);
  if (thumbnail) {
    drawPixelatedImage(context, thumbnail);
  } else if (content.rightText) {
    context.font = `${BODY_SIZE}px ${FONT_FAMILY}`;
    const lines = fitLines(
      [content.rightText],
      { maxWidth: context.canvas.width - PADDING * 2, maxLines: MAX_BODY_LINES },
      measureWith(context),
    );
    drawTextBlock(context, lines, { top: PADDING, size: BODY_SIZE, lineHeight: BODY_LINE_HEIGHT });
  }
  shadeScanlines(context);
}
