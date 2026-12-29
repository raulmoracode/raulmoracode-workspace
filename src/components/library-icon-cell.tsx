import {
  Create,
  Icon,
  type IconProps,
  Light,
  OpenCode,
  Plugin,
} from "@raulmoracode/icons";
import { type ComponentType, useId } from "react";
import {
  LIBRARY_ICON_CELL_SIZE,
  type LibraryIconCellPosition,
} from "@/lib/library-icon-cell";

type TooltipFace = "top" | "bottom";

const LIBRARY_ICONS: Array<{
  name: string;
  IconComponent: ComponentType<IconProps>;
  href: string;
  tooltip: string;
  tooltipFace: TooltipFace;
}> = [
  {
    name: "create",
    IconComponent: Create,
    href: "https://github.com/raulmoracode/raulmoracode-create",
    tooltip: "My CLI for creating frontend templates",
    tooltipFace: "top",
  },
  {
    name: "icon",
    IconComponent: Icon,
    href: "https://github.com/raulmoracode/raulmoracode-icons",
    tooltip: "My React icon library",
    tooltipFace: "top",
  },
  {
    name: "light",
    IconComponent: Light,
    href: "https://github.com/raulmoracode/raulmoracode-skills",
    tooltip: "My OpenCode v2 skills catalogue",
    tooltipFace: "bottom",
  },
  {
    name: "plugin",
    IconComponent: Plugin,
    href: "https://github.com/raulmoracode/raulmoracode-plugins",
    tooltip: "My OpenCode v2 plugins",
    tooltipFace: "bottom",
  },
  {
    name: "opencode",
    IconComponent: OpenCode,
    href: "https://opencode.ai",
    tooltip: "OpenCode is my favorite coding tool",
    tooltipFace: "top",
  },
];

type LibraryIconCellItemProps = LibraryIconCellPosition & {
  iconName: string;
  IconComponent: ComponentType<IconProps>;
  href: string;
  tooltip: string;
  tooltipFace: TooltipFace;
};

function LibraryIconCellItem({
  column,
  row,
  iconName,
  IconComponent,
  href,
  tooltip,
  tooltipFace,
}: LibraryIconCellItemProps) {
  const tooltipId = useId();
  const isTop = tooltipFace === "top";

  return (
    <div
      data-testid="library-icon-cell"
      className="pointer-events-auto absolute"
      style={{
        left: column * LIBRARY_ICON_CELL_SIZE,
        top: row * LIBRARY_ICON_CELL_SIZE,
        width: LIBRARY_ICON_CELL_SIZE - 1,
        height: LIBRARY_ICON_CELL_SIZE - 1,
      }}
    >
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-labelledby={tooltipId}
        className="flex h-full w-full items-center justify-center border border-[var(--clr-border-card)] bg-[var(--clr-bg-badge)] text-[var(--clr-main)] transition-colors hover:bg-[var(--clr-bg-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--clr-hover)]"
      >
        <IconComponent className="size-5" data-icon={iconName} />
      </a>
      <span
        id={tooltipId}
        role="tooltip"
        data-placement={tooltipFace}
        className={`pointer-events-none absolute left-1/2 z-30 w-max max-w-[9rem] -translate-x-1/2 -skew-y-12 rounded-md bg-[var(--clr-main)] px-2.5 py-1.5 text-center text-xs font-medium text-[var(--background)] shadow-md ${
          isTop ? "bottom-full mb-[6px]" : "top-full mt-[6px]"
        }`}
      >
        {tooltip}
        <span
          aria-hidden="true"
          className={`absolute left-1/2 size-2 -translate-x-1/2 rotate-45 bg-[var(--clr-main)] ${
            isTop ? "-bottom-1" : "-top-1"
          }`}
        />
      </span>
    </div>
  );
}

type LibraryIconCellProps = {
  cells: Array<LibraryIconCellPosition>;
};

export function LibraryIconCell({ cells }: LibraryIconCellProps) {
  return (
    <div
      data-testid="library-icon-layer"
      className="pointer-events-none absolute inset-x-0 inset-y-[-30%] z-20 h-[200%] w-full skew-y-12"
    >
      {cells.map(({ column, row }, index) => {
        const icon = LIBRARY_ICONS[index % LIBRARY_ICONS.length];
        if (!icon) return null;

        return (
          <LibraryIconCellItem
            key={`${column}-${row}`}
            column={column}
            row={row}
            iconName={icon.name}
            IconComponent={icon.IconComponent}
            href={icon.href}
            tooltip={icon.tooltip}
            tooltipFace={icon.tooltipFace}
          />
        );
      })}
    </div>
  );
}
