import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CopyLinkButton } from "@/components/copy-link-button";

function stubClipboard(
  writeText = vi.fn().mockResolvedValue(undefined),
  extraNavigator: Record<string, unknown> = {},
) {
  vi.stubGlobal("navigator", {
    ...window.navigator,
    ...extraNavigator,
    clipboard: { writeText },
  });
  return { writeText };
}

describe("CopyLinkButton", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("renders the Link icon in an accessible copy-link button", () => {
    stubClipboard();

    render(<CopyLinkButton />);

    const button = screen.getByRole("button", { name: "Copy page link" });
    expect(button.getAttribute("type")).toBe("button");
    expect(button.querySelector('[data-icon="link"]')).not.toBeNull();
    expect(button.textContent).toBe("");
  });

  it("copies the current page URL to the clipboard", async () => {
    const { writeText } = stubClipboard();

    render(<CopyLinkButton />);
    fireEvent.click(screen.getByRole("button", { name: "Copy page link" }));

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith(window.location.href);
    });
    expect(screen.getByRole("status").textContent).toBe("Link copied");
  });

  it("only copies and never uses the Web Share API", async () => {
    const share = vi.fn();
    const { writeText } = stubClipboard(undefined, { share });

    render(<CopyLinkButton />);
    fireEvent.click(screen.getByRole("button", { name: "Copy page link" }));

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith(window.location.href);
    });
    expect(share).not.toHaveBeenCalled();
  });

  it("reports when copying fails", async () => {
    const writeText = vi.fn().mockRejectedValue(new Error("denied"));
    stubClipboard(writeText);

    render(<CopyLinkButton />);
    fireEvent.click(screen.getByRole("button", { name: "Copy page link" }));

    await waitFor(() => {
      expect(screen.getByRole("status").textContent).toBe(
        "Unable to copy link",
      );
    });
  });
});
