import { expect, test } from "@playwright/test";

test("home page renders the animated grid pattern across the viewport", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/\bdark\b/);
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

  const libraryLinks = page.getByRole("link", {
    name: "This is my icon library",
  });
  await expect(libraryLinks).toHaveCount(4);
  const cellCenters = new Set<string>();
  for (const link of await libraryLinks.all()) {
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute(
      "href",
      "https://github.com/raulmoracode/raulmoracode-icons",
    );
    await expect(link).toHaveAttribute("target", "_blank");
    const linkBox = await link.boundingBox();
    expect(linkBox).not.toBeNull();
    if (linkBox) {
      cellCenters.add(
        `${Math.round(linkBox.x + linkBox.width / 2)}-${Math.round(linkBox.y + linkBox.height / 2)}`,
      );
    }
  }
  expect(cellCenters.size).toBe(4);
  await expect(
    page.locator('[data-testid="library-icon-cell"] [data-icon]'),
  ).toHaveCount(4);
  const iconNames = await page
    .locator('[data-testid="library-icon-cell"] [data-icon]')
    .evaluateAll((elements) =>
      elements.map((element) => element.getAttribute("data-icon")),
    );
  expect(iconNames).toEqual(["create", "icon", "light", "plugin"]);

  const iconLayer = page.getByTestId("library-icon-layer");
  const layerBox = await iconLayer.boundingBox();
  if (box && layerBox) {
    expect(Math.abs(layerBox.x - box.x)).toBeLessThan(1);
    expect(Math.abs(layerBox.y - box.y)).toBeLessThan(1);
    expect(Math.abs(layerBox.width - box.width)).toBeLessThan(1);
    expect(Math.abs(layerBox.height - box.height)).toBeLessThan(1);
  }
  expect(layerBox).not.toBeNull();

  const firstCell = page.getByTestId("library-icon-cell").first();
  const tooltip = firstCell.getByRole("tooltip");
  await expect(tooltip).toHaveCSS("opacity", "0");
  await firstCell.getByRole("link").hover();
  await expect(tooltip).toHaveCSS("opacity", "1");
  await expect(tooltip).toHaveText("This is my icon library");

  await page.mouse.move(400, 300);
  await expect(pattern.locator("svg rect[opacity]").first()).toBeVisible();
});
