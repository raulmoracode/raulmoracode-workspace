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

  const libraryCells = page.getByTestId("library-icon-cell");
  await expect(libraryCells).toHaveCount(4);
  const cellData = await libraryCells.evaluateAll((elements) =>
    elements.map((cell) => ({
      icon: cell.querySelector("[data-icon]")?.getAttribute("data-icon"),
      href: cell.querySelector("a")?.getAttribute("href"),
      target: cell.querySelector("a")?.getAttribute("target"),
      tooltip: cell.querySelector('[role="tooltip"]')?.textContent,
    })),
  );
  expect(cellData).toEqual([
    {
      icon: "create",
      href: "https://github.com/raulmoracode/raulmoracode-create",
      target: "_blank",
      tooltip: "This is my own CLI app for creating frontend templates",
    },
    {
      icon: "icon",
      href: "https://github.com/raulmoracode/raulmoracode-icons",
      target: "_blank",
      tooltip: "This is my icon library",
    },
    {
      icon: "light",
      href: "https://github.com/raulmoracode/raulmoracode-skills",
      target: "_blank",
      tooltip: "This is my OpenCode v2 skill catalogue",
    },
    {
      icon: "plugin",
      href: "https://github.com/raulmoracode/raulmoracode-plugins",
      target: "_blank",
      tooltip: "This is my OpenCode v2 plugins",
    },
  ]);

  const libraryLinks = libraryCells.getByRole("link");
  const cellCenters = new Set<string>();
  for (const link of await libraryLinks.all()) {
    await expect(link).toBeVisible();
    const linkBox = await link.boundingBox();
    expect(linkBox).not.toBeNull();
    if (linkBox) {
      cellCenters.add(
        `${Math.round(linkBox.x + linkBox.width / 2)}-${Math.round(linkBox.y + linkBox.height / 2)}`,
      );
    }
  }
  expect(cellCenters.size).toBe(4);

  const iconLayer = page.getByTestId("library-icon-layer");
  const layerBox = await iconLayer.boundingBox();
  if (box && layerBox) {
    expect(Math.abs(layerBox.x - box.x)).toBeLessThan(1);
    expect(Math.abs(layerBox.y - box.y)).toBeLessThan(1);
    expect(Math.abs(layerBox.width - box.width)).toBeLessThan(1);
    expect(Math.abs(layerBox.height - box.height)).toBeLessThan(1);
  }
  expect(layerBox).not.toBeNull();

  const tooltips = page.getByRole("tooltip");
  await expect(tooltips).toHaveCount(4);
  for (const tooltip of await tooltips.all()) {
    await expect(tooltip).toBeVisible();
    await expect(tooltip).toHaveCSS("opacity", "1");
  }
  await expect(tooltips.first()).toHaveText(
    "This is my own CLI app for creating frontend templates",
  );

  await page.mouse.move(400, 300);
  await expect(pattern.locator("svg rect[opacity]").first()).toBeVisible();
});
