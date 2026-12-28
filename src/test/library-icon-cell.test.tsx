import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LibraryIconCell } from "@/components/library-icon-cell";
import { getLibraryIconCells } from "@/lib/library-icon-cell";

describe("getLibraryIconCells", () => {
  it("places four icon cells around the title corners", () => {
    expect(getLibraryIconCells(1280, 720)).toEqual([
      { column: 7, row: 11 },
      { column: 24, row: 10 },
      { column: 7, row: 18 },
      { column: 24, row: 17 },
    ]);
    expect(getLibraryIconCells(1024, 768)).toEqual([
      { column: 4, row: 12 },
      { column: 21, row: 11 },
      { column: 4, row: 19 },
      { column: 21, row: 18 },
    ]);
  });
});

describe("LibraryIconCell", () => {
  it("links four repo icon cells to the icon library with tooltips", () => {
    render(<LibraryIconCell />);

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
  });
});
