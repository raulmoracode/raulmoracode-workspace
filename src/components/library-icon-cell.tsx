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

const ICON_LIBRARY_URL = "https://github.com/raulmoracode/raulmoracode-icons";

const LIBRARY_ICONS: Array<{
  name: string;
  IconComponent: ComponentType<IconProps>;
}> = [
  { name: "create", IconComponent: Create },
  { name: "icon", IconComponent: Icon },
  { name: "light", IconComponent: Light },
  { name: "plugin", IconComponent: Plugin },
];

type LibraryIconCellItemProps = LibraryIconCellPosition & {
  iconName: string;
  IconComponent: ComponentType<IconProps>;
};

function LibraryIconCellItem({
  column,
  row,
  iconName,
  IconComponent,
}: LibraryIconCellItemProps) {
  const tooltipId = useId();

  return (
    <div
      data-testid="library-icon-cell"
      className="group pointer-events-auto absolute"
      style={{
        left: column * LIBRARY_ICON_CELL_SIZE,
        top: row * LIBRARY_ICON_CELL_SIZE,
        width: LIBRARY_ICON_CELL_SIZE - 1,
        height: LIBRARY_ICON_CELL_SIZE - 1,
      }}
    >
      <a
        href={ICON_LIBRARY_URL}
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
        className="pointer-events-none absolute right-0 bottom-full z-30 mb-2 w-max -skew-y-12 rounded-md bg-[var(--clr-main)] px-2.5 py-1.5 text-xs font-medium whitespace-nowrap text-[var(--background)] opacity-0 shadow-md transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
      >
        This is my icon library
        <span
          aria-hidden="true"
          className="absolute right-4 -bottom-1 size-2 rotate-45 bg-[var(--clr-main)]"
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
          />
        );
      })}
    </div>
  );
}
