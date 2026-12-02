import { expect, test } from "@playwright/test";

const stage = "[data-diorama-status]";
const SCENE_TIMEOUT_MS = 30_000;
/** Rendering the diorama in software makes navigation slow in headless browsers. */
const NAVIGATION_TIMEOUT_MS = 15_000;

test.describe("Index page", () => {
  test("shows the site name over the diorama", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(stage)).toHaveAttribute("data-diorama-status", "ready", {
      timeout: SCENE_TIMEOUT_MS,
    });
    await expect(page.getByRole("link", { name: "Takuya Matsuyama" })).toBeVisible();
  });

  test("welcomes the visitor on the hologram walls", async ({ page, isMobile }) => {
    await page.goto("/");
    await expect(page.locator("canvas")).toHaveAttribute(
      "data-wall-content",
      isMobile ? "welcome-touch" : "welcome",
      { timeout: SCENE_TIMEOUT_MS },
    );
  });

  test("previews a page on the walls while its link is focused", async ({ page, isMobile }) => {
    test.skip(isMobile, "Phones have no keyboard focus to test.");
    await page.goto("/");
    const canvas = page.locator("canvas");
    await expect(canvas).toHaveAttribute("data-wall-content", "welcome", {
      timeout: SCENE_TIMEOUT_MS,
    });
    const worksLink = page.getByRole("link", { name: "Works" });
    await worksLink.focus();
    await expect(canvas).toHaveAttribute("data-wall-content", "works");
    await worksLink.blur();
    await expect(canvas).toHaveAttribute("data-wall-content", "welcome");
  });

  test("lists every destination as a text link in the page's HTML", async ({ page }) => {
    await page.goto("/");
    const links = page.getByRole("navigation", { name: "Site" }).getByRole("link");
    await expect(links).toHaveText([
      "About me",
      "Works",
      "Videos",
      "Blogs",
      "Illustrations",
      "Store",
      "Uses",
    ]);
  });

  test("reveals the text links on keyboard focus and labels the object", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "Phones have no keyboard focus to test.");
    await page.goto("/");
    await expect(page.locator(stage)).toHaveAttribute("data-diorama-status", "ready", {
      timeout: SCENE_TIMEOUT_MS,
    });
    const worksLink = page.getByRole("link", { name: "Works" });
    await worksLink.focus();
    await expect(worksLink).toBeVisible();
    await expect(page.locator(stage).getByText("Works")).toHaveCSS("opacity", "1");
  });

  test("keeps the diorama mounted when a text link opens a page", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(stage)).toHaveAttribute("data-diorama-status", "ready", {
      timeout: SCENE_TIMEOUT_MS,
    });
    await page.locator("canvas").evaluate((canvas) => {
      canvas.dataset.mountedBeforeNavigation = "true";
    });
    await page.getByRole("link", { name: "About me" }).dispatchEvent("click");
    await expect(page).toHaveURL(/\/about$/, { timeout: NAVIGATION_TIMEOUT_MS });
    await expect(page.locator("canvas")).toHaveAttribute("data-mounted-before-navigation", "true");
  });

  test("shows a still image and a visible menu when the scene cannot load", async ({ page }) => {
    await page.route("**/models/campfire.glb", (route) => route.abort());
    await page.goto("/");
    await expect(page.locator(stage)).toHaveAttribute("data-diorama-status", "failed", {
      timeout: SCENE_TIMEOUT_MS,
    });
    await expect(page.locator(`${stage} img`)).toHaveAttribute("src", "/images/diorama-still.jpg");
    await expect(page.getByRole("link", { name: "About me" })).toBeVisible();
  });
});
