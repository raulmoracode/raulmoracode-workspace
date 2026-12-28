import { act, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";

class MockResizeObserver implements ResizeObserver {
  static instances: MockResizeObserver[] = [];
  static readonly disconnectSpy = vi.fn();

  private readonly callback: ResizeObserverCallback;

  constructor(callback: ResizeObserverCallback) {
    this.callback = callback;
    MockResizeObserver.instances.push(this);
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
  disconnect() {
    MockResizeObserver.disconnectSpy();
  }
}

type ReducedMotionMock = {
  setMatches: (matches: boolean) => void;
  listenerCount: () => number;
};

function mockReducedMotion(matches: boolean): ReducedMotionMock {
  const listeners = new Set<() => void>();
  let current = matches;

  const reducedMotionQuery = {
    get matches() {
      return current;
    },
    media: "(prefers-reduced-motion: reduce)",
    onchange: null,
    addEventListener: (_event: string, listener: () => void) => {
      listeners.add(listener);
    },
    removeEventListener: (_event: string, listener: () => void) => {
      listeners.delete(listener);
    },
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  };

  vi.stubGlobal("matchMedia", (query: string) =>
    query === "(prefers-reduced-motion: reduce)"
      ? reducedMotionQuery
      : {
          matches: false,
          media: query,
          onchange: null,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          addListener: vi.fn(),
          removeListener: vi.fn(),
          dispatchEvent: vi.fn(),
        },
  );

  return {
    setMatches(next: boolean) {
      current = next;
      for (const listener of listeners) listener();
    },
    listenerCount: () => listeners.size,
  };
}

describe("AnimatedGridPattern", () => {
  beforeEach(() => {
    MockResizeObserver.instances = [];
    MockResizeObserver.disconnectSpy.mockClear();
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

  it("updates squares when the reduced motion preference changes", async () => {
    const motion = mockReducedMotion(false);
    const { container } = render(<AnimatedGridPattern numSquares={3} />);

    await waitFor(() => {
      expect(container.querySelectorAll("svg svg rect").length).toBe(3);
    });

    await act(async () => {
      motion.setMatches(true);
    });
    expect(container.querySelectorAll("svg svg rect").length).toBe(0);

    await act(async () => {
      motion.setMatches(false);
    });
    expect(container.querySelectorAll("svg svg rect").length).toBe(3);
  });

  it("cleans up the ResizeObserver and media listener on unmount", () => {
    const motion = mockReducedMotion(false);
    const { unmount } = render(<AnimatedGridPattern />);

    expect(motion.listenerCount()).toBe(1);
    expect(MockResizeObserver.instances.length).toBe(1);

    unmount();

    expect(MockResizeObserver.disconnectSpy).toHaveBeenCalledTimes(1);
    expect(motion.listenerCount()).toBe(0);
  });
});
