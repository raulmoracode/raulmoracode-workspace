import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LibraryIconCell } from "@/components/library-icon-cell";
import { getLibraryIconCellPosition } from "@/lib/library-icon-cell";

describe("getLibraryIconCellPosition", () => {
  it("places the icon cell just above the title center", () => {
    expect(getLibraryIconCellPosition(1280, 720)).toEqual({
      column: 16,
      row: 10,
    });
    expect(getLibraryIconCellPosition(1024, 768)).toEqual({
      column: 12,
      row: 11,
    });
  });
});

describe("LibraryIconCell", () => {
  it("links the repo icon to the icon library with a tooltip", () => {
    render(<LibraryIconCell />);

    const link = screen.getByRole("link", {
      name: "This is my icon library",
    });
    expect(link.getAttribute("href")).toBe(
      "https://github.com/raulmoracode/raulmoracode-icons",
    );
    expect(link.getAttribute("target")).toBe("_blank");
    expect(screen.getByRole("tooltip").textContent).toBe(
      "This is my icon library",
    );
  });
});
