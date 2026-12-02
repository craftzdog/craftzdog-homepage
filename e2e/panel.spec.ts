import { expect, test, type Page } from "@playwright/test";

const stage = "[data-diorama-status]";
const SCENE_TIMEOUT_MS = 30_000;
const NAVIGATION_TIMEOUT_MS = 15_000;

/** Waits until the panel has finished popping up, so clicks land where its controls end up. */
const waitForOpenPanel = async (page: Page) => {
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.waitForFunction(() =>
    (document.querySelector("dialog")?.getAnimations() ?? []).every(
      (animation) => animation.playState === "finished",
    ),
  );
};

test.describe("Page panel", () => {
  test("opens a page in the terminal panel, titled with its path", async ({ page }) => {
    await page.goto("/works");
    const panel = page.getByRole("dialog", { name: "~/works" });
    await expect(panel).toBeVisible();
    await expect(panel.getByRole("heading", { level: 1, name: "Works" })).toBeVisible();
  });

  test("keeps previewing the open page on the hologram walls", async ({ page }) => {
    await page.goto("/works");
    await expect(page.locator(stage)).toHaveAttribute("data-diorama-status", "ready", {
      timeout: SCENE_TIMEOUT_MS,
    });
    await expect(page.locator("canvas")).toHaveAttribute("data-wall-content", "works");
  });

  test("goes home when the close button is pressed", async ({ page }) => {
    await page.goto("/videos");
    await waitForOpenPanel(page);
    await page.getByRole("dialog").getByRole("button", { name: "Close" }).click();
    await expect(page).toHaveURL(/\/$/, { timeout: NAVIGATION_TIMEOUT_MS });
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("goes home on Escape", async ({ page }) => {
    await page.goto("/blogs");
    await waitForOpenPanel(page);
    await page.keyboard.press("Escape");
    await expect(page).toHaveURL(/\/$/, { timeout: NAVIGATION_TIMEOUT_MS });
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("goes home on a click outside the window", async ({ page, isMobile }) => {
    test.skip(isMobile, "On phones the panel covers the whole screen");
    await page.goto("/illustrations");
    await waitForOpenPanel(page);
    await page.mouse.click(5, 5);
    await expect(page).toHaveURL(/\/$/, { timeout: NAVIGATION_TIMEOUT_MS });
  });

  test("opens from a text link without reloading the diorama, and closes back to it", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator(stage)).toHaveAttribute("data-diorama-status", "ready", {
      timeout: SCENE_TIMEOUT_MS,
    });
    await page.locator("canvas").evaluate((canvas) => {
      canvas.dataset.mountedBeforeNavigation = "true";
    });
    await page.getByRole("link", { name: "About me" }).dispatchEvent("click");
    const panel = page.getByRole("dialog", { name: "~/about" });
    await expect(panel).toBeVisible({ timeout: NAVIGATION_TIMEOUT_MS });
    await waitForOpenPanel(page);
    await panel.getByRole("button", { name: "Close" }).click();
    await expect(page).toHaveURL(/\/$/, { timeout: NAVIGATION_TIMEOUT_MS });
    await expect(page.locator("canvas")).toHaveAttribute("data-mounted-before-navigation", "true");
    await expect(page.locator("canvas")).toHaveAttribute("data-wall-content", /^welcome/);
  });

  test("shows not found in the panel for an unknown address", async ({ page }) => {
    await page.goto("/nowhere");
    const panel = page.getByRole("dialog", { name: "~/404" });
    await expect(panel.getByRole("heading", { name: "Not found" })).toBeVisible();
  });
});
