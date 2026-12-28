import { Repo } from "@raulmoracode/icons";
import { useId } from "react";

const CELL_SIZE = 40;
const CELL_COLUMN = 24;
const CELL_ROW = 6;
const ICON_LIBRARY_URL = "https://github.com/raulmoracode/raulmoracode-icons";

export function LibraryIconCell() {
  const tooltipId = useId();

  return (
    <div
      data-testid="library-icon-layer"
      className="pointer-events-none absolute inset-x-0 inset-y-[-30%] z-20 h-[200%] w-full skew-y-12"
    >
      <div
        className="group pointer-events-auto absolute"
        style={{
          left: CELL_COLUMN * CELL_SIZE,
          top: CELL_ROW * CELL_SIZE,
          width: CELL_SIZE - 1,
          height: CELL_SIZE - 1,
        }}
      >
        <a
          href={ICON_LIBRARY_URL}
          target="_blank"
          rel="noreferrer"
          aria-labelledby={tooltipId}
          className="flex h-full w-full items-center justify-center border border-foreground/15 bg-foreground/10 text-foreground transition-colors hover:bg-foreground/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <Repo className="size-5" />
        </a>
        <span
          id={tooltipId}
          role="tooltip"
          className="pointer-events-none absolute top-full right-0 z-30 mt-2 w-max -skew-y-12 rounded-md border border-foreground/10 bg-background px-2.5 py-1.5 text-xs font-medium whitespace-nowrap text-foreground opacity-0 shadow-md transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
        >
          This is my icon library
          <span
            aria-hidden="true"
            className="absolute -top-1 right-4 size-2 rotate-45 border-t border-l border-foreground/10 bg-background"
          />
        </span>
      </div>
    </div>
  );
}
