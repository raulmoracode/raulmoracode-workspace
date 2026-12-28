"use client";

import { motion } from "motion/react";
import {
  type ComponentPropsWithoutRef,
  type PointerEvent,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";

export interface AnimatedGridPatternProps
  extends ComponentPropsWithoutRef<"svg"> {
  /** Width of the pattern. */
  width?: number;
  /** Height of the pattern. */
  height?: number;
  /** X offset of the pattern. */
  x?: number;
  /** Y offset of the pattern. */
  y?: number;
  /** Stroke dash array of the pattern. */
  strokeDasharray?: number;
  /** Number of squares in the pattern. */
  numSquares?: number;
  /** Maximum opacity of the pattern. */
  maxOpacity?: number;
  /** Duration of the animation. */
  duration?: number;
  /** Repeat delay of the animation. */
  repeatDelay?: number;
  /** Highlight grid cells traversed by the pointer. */
  interactive?: boolean;
  /** Restrict random squares to a neighborhood around this grid cell. */
  focusCell?: {
    column: number;
    row: number;
    /** Maximum cell offset from the focus cell on each axis. */
    radius?: number;
  };
}

type Square = {
  id: number;
  pos: [number, number];
  iteration: number;
};

type HoveredCell = {
  column: number;
  row: number;
  expiresAt: number;
};

const HOVER_OPACITY = 0.35;
const HOVER_FADE_MS = 700;
const HOVER_TICK_MS = 50;

export function AnimatedGridPattern({
  width = 40,
  height = 40,
  x = -1,
  y = -1,
  strokeDasharray = 0,
  numSquares = 50,
  className,
  maxOpacity = 0.5,
  duration = 4,
  repeatDelay = 0.5,
  interactive = false,
  focusCell,
  onPointerMove,
  onPointerLeave,
  ...props
}: AnimatedGridPatternProps) {
  const id = useId();
  const containerRef = useRef<SVGSVGElement | null>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [squares, setSquares] = useState<Array<Square>>([]);
  const [hoveredCells, setHoveredCells] = useState<Array<HoveredCell>>([]);
  const [now, setNow] = useState(() => Date.now());
  const focusColumn = focusCell?.column;
  const focusRow = focusCell?.row;
  const focusRadius = focusCell?.radius ?? 4;

  const getPos = useCallback((): [number, number] => {
    if (focusColumn !== undefined && focusRow !== undefined) {
      const maxColumn = Math.max(0, Math.ceil(dimensions.width / width) - 1);
      const maxRow = Math.max(0, Math.ceil(dimensions.height / height) - 1);
      const minColumn = Math.min(
        Math.max(0, focusColumn - focusRadius),
        maxColumn,
      );
      const lastColumn = Math.min(
        maxColumn,
        Math.max(0, focusColumn + focusRadius),
      );
      const minRow = Math.min(Math.max(0, focusRow - focusRadius), maxRow);
      const lastRow = Math.min(maxRow, Math.max(0, focusRow + focusRadius));
      const columnCount = lastColumn - minColumn + 1;
      const rowCount = lastRow - minRow + 1;
      const focusColumnOffset = focusColumn - minColumn;
      const focusRowOffset = focusRow - minRow;
      const focusInside =
        focusColumnOffset >= 0 &&
        focusColumnOffset < columnCount &&
        focusRowOffset >= 0 &&
        focusRowOffset < rowCount;
      const candidateCount = columnCount * rowCount - (focusInside ? 1 : 0);
      if (candidateCount <= 0) return [focusColumn, focusRow];

      let index = Math.floor(Math.random() * candidateCount);
      const focusIndex = focusRowOffset * columnCount + focusColumnOffset;
      if (focusInside && index >= focusIndex) index += 1;

      return [
        minColumn + (index % columnCount),
        minRow + Math.floor(index / columnCount),
      ];
    }

    return [
      Math.floor((Math.random() * dimensions.width) / width),
      Math.floor((Math.random() * dimensions.height) / height),
    ];
  }, [
    dimensions.height,
    dimensions.width,
    focusColumn,
    focusRadius,
    focusRow,
    height,
    width,
  ]);

  const generateSquares = useCallback(
    (count: number) => {
      return Array.from({ length: count }, (_, i) => ({
        id: i,
        pos: getPos(),
        iteration: 0,
      }));
    },
    [getPos],
  );

  const updateSquarePosition = useCallback(
    (squareId: number) => {
      setSquares((currentSquares) => {
        const current = currentSquares[squareId];
        if (!current || current.id !== squareId) return currentSquares;
        const nextSquares = currentSquares.slice();
        nextSquares[squareId] = {
          ...current,
          pos: getPos(),
          iteration: current.iteration + 1,
        };
        return nextSquares;
      });
    },
    [getPos],
  );

  const handlePointerMove = (event: PointerEvent<SVGSVGElement>) => {
    onPointerMove?.(event);
    if (!interactive) return;

    const matrix = containerRef.current?.getScreenCTM();
    if (!matrix) return;

    const { a, b, c, d, e, f } = matrix;
    const determinant = a * d - b * c;
    if (determinant === 0) return;

    const offsetX = event.clientX - e;
    const offsetY = event.clientY - f;
    const localX = (d * offsetX - c * offsetY) / determinant;
    const localY = (-b * offsetX + a * offsetY) / determinant;
    const column = Math.floor((localX - x) / width);
    const row = Math.floor((localY - y) / height);
    const currentTime = Date.now();
    const expiresAt = currentTime + HOVER_FADE_MS;

    setNow(currentTime);
    setHoveredCells((currentCells) => {
      const existingIndex = currentCells.findIndex(
        (cell) => cell.column === column && cell.row === row,
      );
      if (existingIndex === -1) {
        return [...currentCells, { column, row, expiresAt }];
      }
      const nextCells = currentCells.slice();
      nextCells[existingIndex] = { column, row, expiresAt };
      return nextCells;
    });
  };

  const handlePointerLeave = (event: PointerEvent<SVGSVGElement>) => {
    onPointerLeave?.(event);
  };

  useEffect(() => {
    if (hoveredCells.length === 0) return;

    const intervalId = window.setInterval(() => {
      const currentTime = Date.now();
      setNow(currentTime);
      setHoveredCells((cells) =>
        cells.filter((cell) => cell.expiresAt > currentTime),
      );
    }, HOVER_TICK_MS);

    return () => window.clearInterval(intervalId);
  }, [hoveredCells.length]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateSquares = () => {
      setSquares(
        reducedMotion.matches || !dimensions.width || !dimensions.height
          ? []
          : generateSquares(numSquares),
      );
    };
    updateSquares();
    reducedMotion.addEventListener("change", updateSquares);
    return () => reducedMotion.removeEventListener("change", updateSquares);
  }, [dimensions.width, dimensions.height, generateSquares, numSquares]);

  useEffect(() => {
    const element = containerRef.current;
    let resizeObserver: ResizeObserver | null = null;
    if (element) {
      resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          setDimensions((currentDimensions) => {
            const nextWidth = entry.contentRect.width;
            const nextHeight = entry.contentRect.height;
            if (
              currentDimensions.width === nextWidth &&
              currentDimensions.height === nextHeight
            ) {
              return currentDimensions;
            }
            return { width: nextWidth, height: nextHeight };
          });
        }
      });
      resizeObserver.observe(element);
    }
    return () => {
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
    };
  }, []);

  return (
    <svg
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        "absolute inset-0 h-full w-full fill-gray-400/30 stroke-gray-400/30",
        interactive ? "pointer-events-auto" : "pointer-events-none",
        className,
      )}
      {...props}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <defs>
        <pattern
          id={id}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          x={x}
          y={y}
        >
          <path
            d={`M.5 ${height}V.5H${width}`}
            fill="none"
            strokeDasharray={strokeDasharray}
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
      <svg x={x} y={y} aria-hidden="true" className="overflow-visible">
        {hoveredCells.map(({ column, row, expiresAt }) => {
          const remaining = Math.min(
            HOVER_FADE_MS,
            Math.max(0, expiresAt - now),
          );
          return (
            <rect
              key={`hover-${column}-${row}`}
              x={column * width + 1}
              y={row * height + 1}
              width={width - 1}
              height={height - 1}
              fill="currentColor"
              opacity={HOVER_OPACITY * (remaining / HOVER_FADE_MS)}
              strokeWidth="0"
            />
          );
        })}
        {squares.map(({ pos: [squareX, squareY], id, iteration }, index) => (
          <motion.rect
            initial={{ opacity: 0 }}
            animate={{ opacity: maxOpacity }}
            transition={{
              duration,
              repeat: 1,
              delay: index * 0.1,
              repeatType: "reverse",
              repeatDelay,
            }}
            onAnimationComplete={() => updateSquarePosition(id)}
            key={`${id}-${iteration}`}
            width={width - 1}
            height={height - 1}
            x={squareX * width + 1}
            y={squareY * height + 1}
            fill="currentColor"
            strokeWidth="0"
          />
        ))}
      </svg>
    </svg>
  );
}
