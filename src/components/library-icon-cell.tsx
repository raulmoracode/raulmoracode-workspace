import {
  Create,
  Icon,
  type IconProps,
  Light,
  Plugin,
} from "@raulmoracode/icons";
import { type ComponentType, useId } from "react";
import {
  LIBRARY_ICON_CELL_SIZE,
  type LibraryIconCellPosition,
} from "@/lib/library-icon-cell";

const LIBRARY_ICONS: Array<{
  name: string;
  IconComponent: ComponentType<IconProps>;
  href: string;
  tooltip: string;
}> = [
  {
    name: "create",
    IconComponent: Create,
    href: "https://github.com/raulmoracode/raulmoracode-create",
    tooltip: "This is my own CLI app for creating frontend templates",
  },
  {
    name: "icon",
    IconComponent: Icon,
    href: "https://github.com/raulmoracode/raulmoracode-icons",
    tooltip: "This is my icon library",
  },
  {
    name: "light",
    IconComponent: Light,
    href: "https://github.com/raulmoracode/raulmoracode-skills",
    tooltip: "This is my OpenCode v2 skill catalogue",
  },
  {
    name: "plugin",
    IconComponent: Plugin,
    href: "https://github.com/raulmoracode/raulmoracode-plugins",
    tooltip: "This is my OpenCode v2 plugins",
  },
];

type LibraryIconCellItemProps = LibraryIconCellPosition & {
  iconName: string;
  IconComponent: ComponentType<IconProps>;
  href: string;
  tooltip: string;
};

function LibraryIconCellItem({
  column,
  row,
  iconName,
  IconComponent,
  href,
  tooltip,
}: LibraryIconCellItemProps) {
  const tooltipId = useId();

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
        className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 w-max max-w-[15rem] -translate-x-1/2 -skew-y-12 rounded-md bg-[var(--clr-main)] px-2.5 py-1.5 text-center text-xs font-medium text-[var(--background)] shadow-md"
      >
        {tooltip}
        <span
          aria-hidden="true"
          className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rotate-45 bg-[var(--clr-main)]"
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
          />
        );
      })}
    </div>
  );
}
