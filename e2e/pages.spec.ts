import { expect, test } from "@playwright/test";

test.describe("Pages", () => {
  test("lists the works in three groups and opens one in the same panel", async ({ page }) => {
    await page.goto("/works");
    const panel = page.getByRole("dialog", { name: "~/works" });
    await expect(panel.getByRole("heading", { level: 1, name: "Works" })).toBeVisible();
    await expect(panel.getByRole("heading", { level: 2, name: "Collaborations" })).toBeVisible();
    await expect(panel.getByRole("heading", { level: 2, name: "Old works" })).toBeVisible();
    await expect(panel.locator('a[href^="/works/"]')).toHaveCount(12);

    await panel
      .getByRole("link", { name: /Inkdrop/ })
      .first()
      .click();
    const detail = page.getByRole("dialog", { name: "~/works/inkdrop" });
    await expect(detail.getByRole("heading", { level: 1, name: "Inkdrop" })).toBeVisible();
    await expect(detail.getByText("2016-")).toBeVisible();
    await expect(detail.getByRole("link", { name: "Works", exact: false }).first()).toHaveAttribute(
      "href",
      "/works",
    );
  });

  test("shows a work's facts, media coverage and reviews", async ({ page }) => {
    await page.goto("/works/freedbtagger");
    const panel = page.getByRole("dialog");
    await expect(panel.getByText("Windows 2000/XP")).toBeVisible();
    await expect(panel.getByRole("heading", { name: "Media coverage" })).toBeVisible();
    await expect(panel.getByRole("heading", { name: "User reviews from Vector" })).toBeVisible();
  });

  test("steps between illustrations", async ({ page }) => {
    await page.goto("/illustrations/kanae");
    const panel = page.getByRole("dialog", { name: "~/illustrations/kanae" });
    await expect(panel.getByRole("heading", { level: 1, name: "叶え" })).toBeVisible();
    await panel.getByRole("link", { name: "Older →" }).click();
    await expect(page).toHaveURL(/\/illustrations\/a-kind-of-line$/);
  });

  test("links the newsletter to its sign-up form", async ({ page }) => {
    await page.goto("/about");
    await expect(page.getByRole("link", { name: "Sign up my newsletter here" })).toHaveAttribute(
      "href",
      "https://www.devas.life/#/portal/signup",
    );
  });

  test("opens the channels and blogs in new tabs", async ({ page }) => {
    await page.goto("/videos");
    await expect(page.getByRole("link", { name: /Dev as Life/ })).toHaveAttribute(
      "target",
      "_blank",
    );
    await page.goto("/blogs");
    await expect(page.getByRole("link", { name: /丁寧に手を抜く/ })).toHaveAttribute(
      "href",
      "https://blog.craftz.dog/",
    );
  });
});
