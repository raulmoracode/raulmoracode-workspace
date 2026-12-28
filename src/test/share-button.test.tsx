import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ShareButton } from "@/components/share-button";

function stubNavigator({
  share,
  writeText = vi.fn().mockResolvedValue(undefined),
}: {
  share?: (data: ShareData) => Promise<void>;
  writeText?: (text: string) => Promise<void>;
}) {
  vi.stubGlobal("navigator", {
    ...window.navigator,
    ...(share ? { share } : {}),
    clipboard: { writeText },
  });
  return { writeText };
}

describe("ShareButton", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    document.title = "";
  });

  it("renders the Share icon in an accessible button", () => {
    stubNavigator({});

    render(<ShareButton />);

    const button = screen.getByRole("button", { name: "Share this page" });
    expect(button.getAttribute("type")).toBe("button");
    expect(button.querySelector('[data-icon="share"]')).not.toBeNull();
    expect(button.textContent).toBe("share");
  });

  it("uses the Web Share API when available", async () => {
    document.title = "raulmoracode workspace";
    const share = vi.fn().mockResolvedValue(undefined);
    const { writeText } = stubNavigator({ share });

    render(<ShareButton />);
    fireEvent.click(screen.getByRole("button", { name: "Share this page" }));

    await waitFor(() => {
      expect(share).toHaveBeenCalledWith({
        title: "raulmoracode workspace",
        url: window.location.href,
      });
    });
    expect(writeText).not.toHaveBeenCalled();
  });

  it("copies the page URL when the Web Share API is unavailable", async () => {
    const { writeText } = stubNavigator({});

    render(<ShareButton />);
    fireEvent.click(screen.getByRole("button", { name: "Share this page" }));

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith(window.location.href);
    });
    expect(screen.getByRole("status").textContent).toBe("Link copied");
  });

  it("falls back to the clipboard when sharing fails", async () => {
    const share = vi.fn().mockRejectedValue(new Error("not allowed"));
    const { writeText } = stubNavigator({ share });

    render(<ShareButton />);
    fireEvent.click(screen.getByRole("button", { name: "Share this page" }));

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith(window.location.href);
    });
    expect(screen.getByRole("status").textContent).toBe("Link copied");
  });

  it("does not show an error when the share sheet is cancelled", async () => {
    const abortError = new Error("cancelled");
    abortError.name = "AbortError";
    const share = vi.fn().mockRejectedValue(abortError);
    const { writeText } = stubNavigator({ share });

    render(<ShareButton />);
    fireEvent.click(screen.getByRole("button", { name: "Share this page" }));

    await waitFor(() => {
      expect(share).toHaveBeenCalled();
    });
    expect(writeText).not.toHaveBeenCalled();
    expect(screen.getByRole("status").textContent).toBe("");
  });

  it("reports when copying also fails", async () => {
    const writeText = vi.fn().mockRejectedValue(new Error("denied"));
    stubNavigator({ writeText });

    render(<ShareButton />);
    fireEvent.click(screen.getByRole("button", { name: "Share this page" }));

    await waitFor(() => {
      expect(screen.getByRole("status").textContent).toBe("Unable to share");
    });
  });
});
