import { act, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";

class MockResizeObserver implements ResizeObserver {
  private readonly callback: ResizeObserverCallback;

  constructor(callback: ResizeObserverCallback) {
    this.callback = callback;
  }

  observe(target: Element) {
    this.callback(
      [
        {
          target,
          contentRect: { width: 400, height: 400 },
        } as ResizeObserverEntry,
      ],
      this,
    );
  }

  unobserve() {}
  disconnect() {}
}

function mockReducedMotion(matches: boolean) {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: query === "(prefers-reduced-motion: reduce)" ? matches : false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
}

describe("AnimatedGridPattern", () => {
  beforeEach(() => {
    vi.stubGlobal("ResizeObserver", MockResizeObserver);
    mockReducedMotion(false);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("renders an aria-hidden svg with the provided className", () => {
    render(<AnimatedGridPattern className="custom-grid" data-testid="grid" />);

    const svg = screen.getByTestId("grid");
    expect(svg.tagName).toBe("svg");
    expect(svg.getAttribute("aria-hidden")).toBe("true");
    expect(svg.getAttribute("class")).toContain("custom-grid");
  });

  it("renders the requested number of animated squares", async () => {
    const { container } = render(<AnimatedGridPattern numSquares={3} />);

    await waitFor(() => {
      expect(container.querySelectorAll("svg svg rect").length).toBe(3);
    });
  });

  it("skips animated squares when reduced motion is preferred", async () => {
    mockReducedMotion(true);
    const { container } = render(<AnimatedGridPattern numSquares={3} />);

    await act(async () => {});
    expect(container.querySelectorAll("svg svg rect").length).toBe(0);
  });
});
