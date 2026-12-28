import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LibraryIconCell } from "@/components/library-icon-cell";
import { getLibraryIconCells } from "@/lib/library-icon-cell";

function seededRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

describe("getLibraryIconCells", () => {
  it("picks four distinct cells around the title for different viewports", () => {
    const viewports = [
      [1280, 720],
      [1024, 768],
      [390, 844],
    ] as const;

    for (const [width, height] of viewports) {
      const cells = getLibraryIconCells(width, height, seededRandom(42));
      expect(cells).toHaveLength(4);
      expect(
        new Set(cells.map((cell) => `${cell.column}-${cell.row}`)).size,
      ).toBe(4);
    }
  });

  it("varies the cells with the random source", () => {
    const first = getLibraryIconCells(1280, 720, seededRandom(1));
    const second = getLibraryIconCells(1280, 720, seededRandom(2));

    expect(first).not.toEqual(second);
  });
});

const EXPECTED_ICONS = [
  {
    icon: "create",
    href: "https://github.com/raulmoracode/raulmoracode-create",
    tooltip: "This is my own CLI app for creating frontend templates",
  },
  {
    icon: "icon",
    href: "https://github.com/raulmoracode/raulmoracode-icons",
    tooltip: "This is my icon library",
  },
  {
    icon: "light",
    href: "https://github.com/raulmoracode/raulmoracode-skills",
    tooltip: "This is my OpenCode v2 skill catalogue",
  },
  {
    icon: "plugin",
    href: "https://github.com/raulmoracode/raulmoracode-plugins",
    tooltip: "This is my OpenCode v2 plugins",
  },
];

describe("LibraryIconCell", () => {
  it("renders each icon with its own link and tooltip", () => {
    render(
      <LibraryIconCell
        cells={[
          { column: 7, row: 11 },
          { column: 24, row: 10 },
          { column: 7, row: 18 },
          { column: 24, row: 17 },
        ]}
      />,
    );

    for (const expected of EXPECTED_ICONS) {
      const link = screen.getByRole("link", { name: expected.tooltip });
      expect(link.getAttribute("href")).toBe(expected.href);
      expect(link.getAttribute("target")).toBe("_blank");
      expect(link.querySelector("[data-icon]")?.getAttribute("data-icon")).toBe(
        expected.icon,
      );
    }

    const tooltips = screen.getAllByRole("tooltip");
    expect(tooltips).toHaveLength(4);
    expect(tooltips.map((tooltip) => tooltip.textContent)).toEqual(
      EXPECTED_ICONS.map((expected) => expected.tooltip),
    );
  });
});
