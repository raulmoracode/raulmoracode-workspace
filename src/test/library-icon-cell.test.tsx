import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LibraryIconCell } from "@/components/library-icon-cell";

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
