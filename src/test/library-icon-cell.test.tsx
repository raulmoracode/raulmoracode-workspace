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

describe("LibraryIconCell", () => {
  it("links four repo icon cells to the icon library with tooltips", () => {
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

    const links = screen.getAllByRole("link", {
      name: "This is my icon library",
    });
    expect(links).toHaveLength(4);
    for (const link of links) {
      expect(link.getAttribute("href")).toBe(
        "https://github.com/raulmoracode/raulmoracode-icons",
      );
      expect(link.getAttribute("target")).toBe("_blank");
    }

    const tooltips = screen.getAllByRole("tooltip");
    expect(tooltips).toHaveLength(4);
    for (const tooltip of tooltips) {
      expect(tooltip.textContent).toBe("This is my icon library");
    }

    const iconNames = screen
      .getAllByTestId("library-icon-cell")
      .map((cell) =>
        cell.querySelector("[data-icon]")?.getAttribute("data-icon"),
      );
    expect(iconNames).toEqual(["create", "icon", "light", "plugin"]);
  });
});
