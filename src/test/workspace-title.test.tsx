import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { WorkspaceTitle } from "@/components/workspace-title";

describe("WorkspaceTitle", () => {
  it("renders the two-line workspace title as a heading", () => {
    render(<WorkspaceTitle />);

    const heading = screen.getByRole("heading", { level: 1 });
    const lines = [...heading.querySelectorAll("span")].map(
      (span) => span.textContent,
    );

    expect(lines).toEqual(["raulmoracode", "workspace"]);
    expect(heading.textContent).toBe("raulmoracodeworkspace");
  });
});
