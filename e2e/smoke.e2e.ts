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
    elements.map((cell) => {
      const link = cell.matches("a") ? cell : cell.querySelector("a");
      return {
        icon: cell.querySelector("[data-icon]")?.getAttribute("data-icon"),
        href: link?.getAttribute("href"),
        target: link?.getAttribute("target"),
      };
    }),
  );
  expect(cellData).toEqual([
    {
      icon: "create",
      href: "https://github.com/raulmoracode/raulmoracode-create",
      target: "_blank",
    },
    {
      icon: "icon",
      href: "https://github.com/raulmoracode/raulmoracode-icons",
      target: "_blank",
    },
    {
      icon: "light",
      href: "https://github.com/raulmoracode/raulmoracode-skills",
      target: "_blank",
    },
    {
      icon: "plugin",
      href: "https://github.com/raulmoracode/raulmoracode-plugins",
      target: "_blank",
    },
  ]);

  const tooltipTexts = await page
    .getByRole("tooltip")
    .evaluateAll((elements) => elements.map((element) => element.textContent));
  expect(tooltipTexts).toEqual([
    "This is my own CLI app for creating frontend templates",
    "This is my icon library",
    "This is my OpenCode v2 skill catalogue",
    "This is my OpenCode v2 plugins",
  ]);

  const cellCenters = new Set<string>();
  const cellBoxes: Array<{
    x: number;
    y: number;
    width: number;
    height: number;
  }> = [];
  for (const cell of await libraryCells.all()) {
    await expect(cell).toBeVisible();
    const cellBox = await cell.boundingBox();
    expect(cellBox).not.toBeNull();
    if (cellBox) {
      cellBoxes.push(cellBox);
      cellCenters.add(
        `${Math.round(cellBox.x + cellBox.width / 2)}-${Math.round(cellBox.y + cellBox.height / 2)}`,
      );
    }
  }
  expect(cellCenters.size).toBe(4);

  const titleBox = await title.boundingBox();
  const tooltips = page.getByRole("tooltip");
  await expect(tooltips).toHaveCount(4);
  for (const tooltip of await tooltips.all()) {
    await expect(tooltip).toBeVisible();
    await expect(tooltip).toHaveCSS("opacity", "1");
    const tooltipBox = await tooltip.boundingBox();
    expect(tooltipBox).not.toBeNull();
    if (tooltipBox && titleBox) {
      const overlapWidth =
        Math.min(tooltipBox.x + tooltipBox.width, titleBox.x + titleBox.width) -
        Math.max(tooltipBox.x, titleBox.x);
      const overlapHeight =
        Math.min(
          tooltipBox.y + tooltipBox.height,
          titleBox.y + titleBox.height,
        ) - Math.max(tooltipBox.y, titleBox.y);
      expect(overlapWidth <= 0 || overlapHeight <= 0).toBe(true);
    }
    if (tooltipBox) {
      for (const cellBox of cellBoxes) {
        const overlapWidth =
          Math.min(tooltipBox.x + tooltipBox.width, cellBox.x + cellBox.width) -
          Math.max(tooltipBox.x, cellBox.x);
        const overlapHeight =
          Math.min(
            tooltipBox.y + tooltipBox.height,
            cellBox.y + cellBox.height,
          ) - Math.max(tooltipBox.y, cellBox.y);
        expect(overlapWidth <= 0 || overlapHeight <= 0).toBe(true);
      }
    }
  }
  await expect(tooltips.first()).toHaveText(
    "This is my own CLI app for creating frontend templates",
  );

  await page.mouse.move(400, 300);
  await expect(pattern.locator("svg rect[opacity]").first()).toBeVisible();
});

test("shows a share button with the Share icon below the title", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto("/");

  const title = page.getByTestId("workspace-title");
  const button = page.getByRole("button", { name: "Share this page" });
  await expect(button).toBeVisible();
  await expect(button.locator('[data-icon="share"]')).toBeVisible();
  await expect(button).toHaveText("");
  await expect(button).not.toHaveCSS("border-radius", "0px");

  const [buttonColors, tooltipColors] = await Promise.all([
    button.evaluate((element) => {
      const styles = getComputedStyle(element);
      return { background: styles.backgroundColor, color: styles.color };
    }),
    page
      .getByRole("tooltip")
      .first()
      .evaluate((element) => {
        const styles = getComputedStyle(element);
        return { background: styles.backgroundColor, color: styles.color };
      }),
  ]);
  expect(buttonColors.background).toBe(tooltipColors.background);
  expect(buttonColors.color).toBe(tooltipColors.color);

  const [titleTransform, buttonTransform] = await Promise.all([
    title.evaluate((element) => getComputedStyle(element).transform),
    button.evaluate((element) => getComputedStyle(element).transform),
  ]);
  expect(titleTransform).not.toBe("none");
  expect(buttonTransform).toBe(titleTransform);

  const buttonBox = await button.boundingBox();
  const lastLetter = await page.evaluate(() => {
    const heading = document.querySelector('[data-testid="workspace-title"]');
    const workspaceLine = heading?.querySelectorAll("span")[1];
    const textNode = workspaceLine?.firstChild;
    if (!workspaceLine || !textNode?.textContent) return null;
    const range = document.createRange();
    range.setStart(textNode, textNode.textContent.length - 1);
    range.setEnd(textNode, textNode.textContent.length);
    const rect = range.getBoundingClientRect();
    return {
      centerX: rect.left + rect.width / 2,
      bottom: rect.bottom,
    };
  });
  expect(buttonBox).not.toBeNull();
  expect(lastLetter).not.toBeNull();
  if (buttonBox && lastLetter) {
    const buttonCenterX = buttonBox.x + buttonBox.width / 2;
    expect(Math.abs(buttonCenterX - lastLetter.centerX)).toBeLessThanOrEqual(3);
    expect(buttonBox.y).toBeGreaterThanOrEqual(lastLetter.bottom);
  }
});

test("keeps the title and tooltips inside a small viewport", async ({
  page,
}) => {
  await page.setViewportSize({ width: 700, height: 300 });
  await page.goto("/");

  const titleBox = await page.getByRole("heading", { level: 1 }).boundingBox();
  expect(titleBox).not.toBeNull();
  if (titleBox) {
    expect(titleBox.x).toBeGreaterThanOrEqual(0);
    expect(titleBox.y).toBeGreaterThanOrEqual(0);
    expect(titleBox.x + titleBox.width).toBeLessThanOrEqual(700);
    expect(titleBox.y + titleBox.height).toBeLessThanOrEqual(300);
  }

  const tooltips = await page.getByRole("tooltip").all();
  expect(tooltips).toHaveLength(4);
  for (const tooltip of tooltips) {
    const box = await tooltip.boundingBox();
    expect(box).not.toBeNull();
    if (box) {
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.y).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(700);
      expect(box.y + box.height).toBeLessThanOrEqual(300);
    }
  }
});

test("keeps icon cell positions stable across a reload", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto("/");
  const cells = page.getByTestId("library-icon-cell");
  await expect(cells).toHaveCount(4);
  await expect(cells.first()).toBeVisible();

  const measureCells = async () => {
    const boxes: Array<{
      x: number;
      y: number;
      width: number;
      height: number;
    }> = [];
    for (const cell of await cells.all()) {
      const box = await cell.boundingBox();
      expect(box).not.toBeNull();
      if (box) {
        boxes.push(box);
      }
    }
    return boxes;
  };

  const beforeReload = await measureCells();
  expect(beforeReload).toHaveLength(4);

  await page.reload();
  await expect(cells).toHaveCount(4);
  await expect(cells.first()).toBeVisible();
  const afterReload = await measureCells();
  expect(afterReload).toHaveLength(4);

  for (let index = 0; index < beforeReload.length; index += 1) {
    const before = beforeReload[index];
    const after = afterReload[index];
    expect(before).toBeDefined();
    expect(after).toBeDefined();
    if (before && after) {
      expect(Math.abs(after.x - before.x)).toBeLessThanOrEqual(1);
      expect(Math.abs(after.y - before.y)).toBeLessThanOrEqual(1);
      expect(Math.abs(after.width - before.width)).toBeLessThanOrEqual(1);
      expect(Math.abs(after.height - before.height)).toBeLessThanOrEqual(1);
    }
  }
});

test("locks the page to the viewport so it cannot scroll", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto("/");
  await expect(page.getByTestId("library-icon-cell")).toHaveCount(4);

  const metrics = await page.evaluate(() => ({
    scrollHeight: document.documentElement.scrollHeight,
    innerHeight: window.innerHeight,
    scrollY: window.scrollY,
  }));
  expect(metrics.scrollHeight).toBeLessThanOrEqual(metrics.innerHeight + 1);
  expect(metrics.scrollY).toBe(0);

  await page.mouse.move(640, 360);
  await page.mouse.wheel(0, 600);
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => resolve());
        });
      }),
  );
  const scrollAfterWheel = await page.evaluate(() => window.scrollY);
  expect(scrollAfterWheel).toBe(0);
});
