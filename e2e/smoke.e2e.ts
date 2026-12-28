import { expect, test } from "@playwright/test";

test("home page renders the animated grid pattern across the viewport", async ({
  page,
}) => {
  await page.goto("/");
  const pattern = page.getByTestId("animated-grid-pattern");
  await expect(pattern).toBeVisible();

  const viewport = page.viewportSize();
  const box = await pattern.boundingBox();
  expect(viewport).not.toBeNull();
  expect(box).not.toBeNull();

  if (viewport && box) {
    expect(box.x).toBeLessThanOrEqual(0);
    expect(box.y).toBeLessThanOrEqual(0);
    expect(box.x + box.width).toBeGreaterThanOrEqual(viewport.width);
    expect(box.y + box.height).toBeGreaterThanOrEqual(viewport.height);
  }

  const title = page.getByRole("heading", { level: 1 });
  await expect(title).toBeVisible();
  await expect(title).toContainText("raulmoracode");
  await expect(title).toContainText("workspace");

  const [patternTransform, titleTransform] = await Promise.all([
    pattern.evaluate((element) => getComputedStyle(element).transform),
    title.evaluate((element) => getComputedStyle(element).transform),
  ]);
  expect(patternTransform).not.toBe("none");
  expect(titleTransform).toBe(patternTransform);

  await page.mouse.move(400, 300);
  await expect(pattern.locator("svg rect[opacity]").first()).toBeVisible();
});
