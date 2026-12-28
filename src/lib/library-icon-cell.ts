export const LIBRARY_ICON_CELL_SIZE = 40;
export const LIBRARY_ICON_CELL_RADIUS = 8;

export type LibraryIconCellPosition = {
  column: number;
  row: number;
};

const SKEW_RADIANS = (12 * Math.PI) / 180;

function toGridCell(
  targetX: number,
  targetY: number,
  viewportWidth: number,
  viewportHeight: number,
  maxColumn: number,
  maxRow: number,
): LibraryIconCellPosition {
  const size = LIBRARY_ICON_CELL_SIZE;
  const column = Math.min(
    maxColumn,
    Math.max(0, Math.round((targetX - (size - 1) / 2) / size)),
  );
  const cellCenterX = column * size + (size - 1) / 2;
  const layerTop = -0.3 * viewportHeight;
  const localY =
    targetY -
    layerTop -
    Math.tan(SKEW_RADIANS) * (cellCenterX - viewportWidth / 2);
  const row = Math.min(
    maxRow,
    Math.max(0, Math.round((localY - (size - 1) / 2) / size)),
  );

  return { column, row };
}

/**
 * Picks four grid cells around the workspace title, one just outside each
 * visual corner of the skewed title block, mirroring the grid layer geometry
 * (`top: -30%`, `height: 200%`, `skewY(12deg)`) and the responsive title size
 * (`text-6xl` below 640px, `text-8xl` from 640px).
 */
export function getLibraryIconCells(
  viewportWidth: number,
  viewportHeight: number,
): Array<LibraryIconCellPosition> {
  const size = LIBRARY_ICON_CELL_SIZE;
  const maxColumn = Math.max(0, Math.ceil(viewportWidth / size) - 1);
  const maxRow = Math.max(0, Math.ceil((2 * viewportHeight) / size) - 1);
  const titleWidth = viewportWidth >= 640 ? 560 : 360;
  const titleHeight = viewportWidth >= 640 ? 192 : 120;
  const titleLeft = viewportWidth / 2 - titleWidth / 2;
  const titleRight = viewportWidth / 2 + titleWidth / 2;
  const titleTop = viewportHeight / 2 - titleHeight / 2;
  const titleBottom = viewportHeight / 2 + titleHeight / 2;
  const halfSkew = Math.tan(SKEW_RADIANS) * (titleWidth / 2);
  const margin = 50;

  const targets: Array<[number, number]> = [
    [titleLeft - margin, titleTop - halfSkew - margin],
    [titleRight + margin, titleTop + halfSkew - margin],
    [titleLeft - margin, titleBottom - halfSkew + margin],
    [titleRight + margin, titleBottom + halfSkew + margin],
  ];

  return targets.map(([x, y]) =>
    toGridCell(x, y, viewportWidth, viewportHeight, maxColumn, maxRow),
  );
}
