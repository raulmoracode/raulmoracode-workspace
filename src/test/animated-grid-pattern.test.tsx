import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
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
    cleanup();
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

  it("spreads animated squares within the focus cells radius", async () => {
    const { container } = render(
      <AnimatedGridPattern
        focusCells={[{ column: 5, row: 5 }]}
        focusRadius={1}
        numSquares={20}
      />,
    );

    await waitFor(() => {
      expect(container.querySelectorAll("svg svg rect").length).toBe(20);
    });

    const allowed = [161, 201, 241];
    const rects = [...container.querySelectorAll("svg svg rect")];

    for (const rect of rects) {
      const x = Number(rect.getAttribute("x"));
      const y = Number(rect.getAttribute("y"));
      expect(allowed).toContain(x);
      expect(allowed).toContain(y);
      expect([x, y]).not.toEqual([201, 201]);
    }
  });

  it("spreads animated squares around any of the focus cells", async () => {
    const { container } = render(
      <AnimatedGridPattern
        focusCells={[
          { column: 1, row: 1 },
          { column: 6, row: 6 },
        ]}
        focusRadius={1}
        numSquares={20}
      />,
    );

    await waitFor(() => {
      expect(container.querySelectorAll("svg svg rect").length).toBe(20);
    });

    const rects = [...container.querySelectorAll("svg svg rect")];
    for (const rect of rects) {
      const column = (Number(rect.getAttribute("x")) - 1) / 40;
      const row = (Number(rect.getAttribute("y")) - 1) / 40;
      const nearFirst =
        Math.abs(column - 1) <= 1 &&
        Math.abs(row - 1) <= 1 &&
        !(column === 1 && row === 1);
      const nearSecond =
        Math.abs(column - 6) <= 1 &&
        Math.abs(row - 6) <= 1 &&
        !(column === 6 && row === 6);
      expect(nearFirst || nearSecond).toBe(true);
    }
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

  it("highlights cells traversed by the pointer", () => {
    mockReducedMotion(true);
    const { container } = render(
      <AnimatedGridPattern interactive data-testid="grid" />,
    );
    const svg = screen.getByTestId("grid");
    Object.defineProperty(svg, "getScreenCTM", {
      configurable: true,
      value: () => ({ a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 }),
    });

    fireEvent.pointerMove(svg, { clientX: 45, clientY: 45 });
    const highlighted = container.querySelectorAll("svg svg rect");
    expect(highlighted.length).toBe(1);
    expect(highlighted[0].getAttribute("x")).toBe("41");
    expect(Number(highlighted[0].getAttribute("opacity"))).toBeCloseTo(0.35);

    fireEvent.pointerMove(svg, { clientX: 45, clientY: 45 });
    expect(container.querySelectorAll("svg svg rect").length).toBe(1);

    fireEvent.pointerMove(svg, { clientX: 85, clientY: 45 });
    expect(container.querySelectorAll("svg svg rect").length).toBe(2);

    fireEvent.pointerLeave(svg);
    expect(container.querySelectorAll("svg svg rect").length).toBe(2);
  });

  it("fades traversed cells out over time", () => {
    vi.useFakeTimers();
    try {
      mockReducedMotion(true);
      const { container } = render(
        <AnimatedGridPattern interactive data-testid="grid" />,
      );
      const svg = screen.getByTestId("grid");
      Object.defineProperty(svg, "getScreenCTM", {
        configurable: true,
        value: () => ({ a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 }),
      });

      fireEvent.pointerMove(svg, { clientX: 45, clientY: 45 });
      const rect = () => container.querySelector("svg svg rect");
      const initialOpacity = Number(rect()?.getAttribute("opacity"));
      expect(initialOpacity).toBeCloseTo(0.35);

      act(() => {
        vi.advanceTimersByTime(350);
      });
      const midOpacity = Number(rect()?.getAttribute("opacity"));
      expect(midOpacity).toBeGreaterThan(0);
      expect(midOpacity).toBeLessThan(initialOpacity);

      act(() => {
        vi.advanceTimersByTime(400);
      });
      expect(rect()).toBeNull();
    } finally {
      vi.useRealTimers();
    }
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
