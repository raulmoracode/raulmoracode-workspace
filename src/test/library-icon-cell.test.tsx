import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LibraryIconCell } from "@/components/library-icon-cell";
import {
  getGridCellPagePosition,
  getLibraryIconCells,
  getShareCell,
  getWorkspaceTitleFontSize,
  LIBRARY_ICON_CELL_SIZE,
  type LibraryIconCellPosition,
} from "@/lib/library-icon-cell";

const VIEWPORTS = [
  [1280, 720],
  [1024, 768],
  [390, 844],
] as const;

describe("getLibraryIconCells", () => {
  it.each(VIEWPORTS)(
    "returns five distinct cells inside the viewport for %ix%i",
    (width, height) => {
      const cells = getLibraryIconCells(width, height);

      expect(cells).toHaveLength(5);
      expect(
        new Set(cells.map((cell) => `${cell.column}-${cell.row}`)).size,
      ).toBe(5);

      for (const cell of cells) {
        expect(Number.isInteger(cell.column)).toBe(true);
        expect(Number.isInteger(cell.row)).toBe(true);
        expect(cell.column).toBeGreaterThanOrEqual(0);
        expect(cell.row).toBeGreaterThanOrEqual(0);
        expect(cell.column * LIBRARY_ICON_CELL_SIZE).toBeLessThan(width);
      }

      const [topLeft, topRight, bottomLeft, bottomRight, topCenter] = cells;
      expect(topLeft?.column).toBeLessThan(topRight?.column ?? -1);
      expect(bottomLeft?.column).toBeLessThan(bottomRight?.column ?? -1);
      expect(topLeft?.row).toBeLessThan(bottomLeft?.row ?? -1);
      expect(topRight?.row).toBeLessThan(bottomRight?.row ?? -1);
      expect(topCenter?.column).toBeGreaterThan(topLeft?.column ?? -1);
      expect(topCenter?.column).toBeLessThan(topRight?.column ?? -1);
      expect(topCenter?.row).toBeLessThan(bottomLeft?.row ?? -1);
    },
  );

  it("returns the same cells for the same viewport without a random source", () => {
    expect(getLibraryIconCells.length).toBe(2);
    const random = vi.spyOn(Math, "random").mockImplementation(() => {
      throw new Error("getLibraryIconCells must not depend on Math.random");
    });

    try {
      const first = getLibraryIconCells(1280, 720);
      const second = getLibraryIconCells(1280, 720);

      expect(second).toEqual(first);
    } finally {
      random.mockRestore();
    }
  });
});

const EXPECTED_ICONS = [
  {
    icon: "create",
    href: "https://github.com/raulmoracode/raulmoracode-create",
    tooltip: "My CLI for creating frontend templates",
    placement: "top",
  },
  {
    icon: "icon",
    href: "https://github.com/raulmoracode/raulmoracode-icons",
    tooltip: "My React icon library",
    placement: "top",
  },
  {
    icon: "light",
    href: "https://github.com/raulmoracode/raulmoracode-skills",
    tooltip: "My OpenCode v2 skills catalogue",
    placement: "bottom",
  },
  {
    icon: "plugin",
    href: "https://github.com/raulmoracode/raulmoracode-plugins",
    tooltip: "My OpenCode v2 plugins",
    placement: "bottom",
  },
  {
    icon: "opencode",
    href: "https://opencode.ai",
    tooltip: "OpenCode is my favorite coding tool",
    placement: "top",
  },
] as const;

const CELLS: Array<LibraryIconCellPosition> = [
  { column: 2, row: 2 },
  { column: 20, row: 2 },
  { column: 2, row: 12 },
  { column: 20, row: 12 },
  { column: 10, row: 2 },
];

describe("getShareCell", () => {
  it("places the share button on the next grid cell right of the final e", () => {
    const width = 1280;
    const height = 720;
    const cell = getShareCell(width, height);
    const position = getGridCellPagePosition(cell, width, height);
    const fontSize = getWorkspaceTitleFontSize(width, height);
    const eRight = width / 2 + fontSize * (2.06 + 0.26);

    expect(cell).toEqual({ column: 23, row: 16 });
    expect(position.x - 19.5).toBeGreaterThanOrEqual(eRight);
    expect(position.x).toBeCloseTo(cell.column * LIBRARY_ICON_CELL_SIZE + 19.5);
  });

  it("returns the same share cell for the same viewport", () => {
    expect(getShareCell(1024, 768)).toEqual(getShareCell(1024, 768));
    expect(getShareCell(390, 844)).toEqual(getShareCell(390, 844));
  });
});

describe("LibraryIconCell", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders the five icons with their links, tooltips, and placements in order", () => {
    render(<LibraryIconCell cells={CELLS} />);

    const links = screen.getAllByRole("link");
    const tooltips = screen.getAllByRole("tooltip");
    expect(links).toHaveLength(5);
    expect(tooltips).toHaveLength(5);
    expect(links.map((link) => link.getAttribute("href"))).toEqual(
      EXPECTED_ICONS.map((expected) => expected.href),
    );

    EXPECTED_ICONS.forEach((expected, index) => {
      const link = screen.getByRole("link", { name: expected.tooltip });
      expect(link.getAttribute("href")).toBe(expected.href);
      expect(link.getAttribute("target")).toBe("_blank");
      expect(link.querySelector("[data-icon]")?.getAttribute("data-icon")).toBe(
        expected.icon,
      );

      const tooltip = tooltips[index];
      expect(tooltip).toBeDefined();
      if (!tooltip) return;
      expect(tooltip.textContent).toBe(expected.tooltip);
      expect(tooltip.getAttribute("data-placement")).toBe(expected.placement);
      expect(tooltip.querySelector('span[aria-hidden="true"]')).not.toBeNull();
    });
  });
});
