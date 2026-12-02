import { chromium, type Browser } from "@playwright/test";

/**
 * Captures stills of the diorama from a running site: the social card, and the image
 * shown when a browser cannot render the 3D scene.
 *
 * Usage: `vpx scripts/capture-diorama-stills.ts [base URL]` with the site running
 * (`vp run dev`). The base URL defaults to http://localhost:3000.
 */

const DEFAULT_BASE_URL = "http://localhost:3000";
const SCENE_TIMEOUT_MS = 60_000;
const FADE_IN_SETTLE_MS = 1500;
const JPEG_QUALITY = 85;
const HIDE_EVERYTHING_BUT_THE_STAGE = "header, main, footer { visibility: hidden !important; }";

const STILLS = [
  { path: "public/images/diorama-card.jpg", width: 1200, height: 630 },
  { path: "public/images/diorama-still.jpg", width: 1600, height: 1200 },
] as const;

type Still = (typeof STILLS)[number];

const captureStill = async (browser: Browser, baseUrl: string, still: Still) => {
  const page = await browser.newPage({ viewport: { width: still.width, height: still.height } });
  try {
    await page.goto(baseUrl);
    await page.addStyleTag({ content: HIDE_EVERYTHING_BUT_THE_STAGE });
    await page
      .locator('[data-diorama-status="ready"]')
      .waitFor({ state: "attached", timeout: SCENE_TIMEOUT_MS });
    await page.waitForTimeout(FADE_IN_SETTLE_MS);
    await page.screenshot({ path: still.path, type: "jpeg", quality: JPEG_QUALITY });
    process.stdout.write(`Saved ${still.path} (${still.width}×${still.height})\n`);
  } finally {
    await page.close();
  }
};

const baseUrl = process.argv[2] ?? DEFAULT_BASE_URL;
const browser = await chromium.launch();
try {
  for (const still of STILLS) {
    await captureStill(browser, baseUrl, still);
  }
} catch (error) {
  process.stderr.write(`Could not capture the diorama stills: ${String(error)}\n`);
  process.exitCode = 1;
} finally {
  await browser.close();
}
