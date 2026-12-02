import { expect, test, type Page } from "@playwright/test";

const SCENE_TIMEOUT_MS = 30_000;

const waitForScene = async (page: Page) => {
  await page.goto("/");
  await expect(page.locator("[data-diorama-status]")).toHaveAttribute(
    "data-diorama-status",
    "ready",
    { timeout: SCENE_TIMEOUT_MS },
  );
};

const actionBar = (page: Page) => page.getByRole("complementary", { name: "Selected object" });

test.describe("Action bar", () => {
  test("offers an Open button for the highlighted object on a phone", async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, "The bar is for touch screens");
    await waitForScene(page);
    await page.getByRole("link", { name: "Works" }).focus();
    await expect(actionBar(page)).toBeVisible();
    await expect(actionBar(page).getByText("Inkdrop")).toBeVisible();
    await actionBar(page).getByRole("button", { name: "Open →" }).click();
    await expect(page).toHaveURL(/\/works$/);
    await expect(page.getByRole("dialog", { name: "~/works" })).toBeVisible();
  });

  test("says where an outside link goes", async ({ page, isMobile }) => {
    test.skip(!isMobile, "The bar is for touch screens");
    await waitForScene(page);
    await page.getByRole("link", { name: "Store" }).focus();
    await expect(
      actionBar(page).getByRole("button", { name: "Open store.craftz.dog ↗" }),
    ).toBeVisible();
  });

  test("slides away when the highlight is cleared", async ({ page, isMobile }) => {
    test.skip(!isMobile, "The bar is for touch screens");
    await waitForScene(page);
    const worksLink = page.getByRole("link", { name: "Works" });
    await worksLink.focus();
    await expect(actionBar(page)).toBeVisible();
    await worksLink.blur();
    await expect(actionBar(page)).toHaveCount(0);
  });

  test("never shows with a mouse", async ({ page, isMobile }) => {
    test.skip(isMobile, "Checks the desktop");
    await waitForScene(page);
    await page.getByRole("link", { name: "Works" }).focus();
    await expect(page.getByRole("button", { name: "Open →" })).toHaveCount(0);
  });
});
