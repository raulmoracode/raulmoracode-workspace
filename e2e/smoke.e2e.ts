import { expect, test } from "@playwright/test";

test("home page renders the animated grid pattern", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("animated-grid-pattern")).toBeVisible();
});
