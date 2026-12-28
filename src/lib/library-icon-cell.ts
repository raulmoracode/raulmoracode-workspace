export const LIBRARY_ICON_CELL_SIZE = 40;
export const LIBRARY_ICON_CELL_RADIUS = 8;

export type LibraryIconCellPosition = {
  column: number;
  row: number;
};

const SKEW_RADIANS = (12 * Math.PI) / 180;
const TITLE_GAP = 14;
const MAX_TITLE_GAP = 160;

/**
 * Picks four distinct grid cells scattered around the workspace title, one in
 * each visual quadrant, keeping every cell fully visible and outside the
 * skewed title block (plus a small gap). The grid layer geometry (`top: -30%`,
 * `height: 200%`, `skewY(12deg)`) and responsive title size (`text-6xl` below
 * 640px, `text-8xl` from 640px) are mirrored here.
 */
export function getLibraryIconCells(
  viewportWidth: number,
  viewportHeight: number,
  random: () => number = Math.random,
): Array<LibraryIconCellPosition> {
  const size = LIBRARY_ICON_CELL_SIZE;
  const half = (size - 1) / 2;
  const maxColumn = Math.max(0, Math.ceil(viewportWidth / size) - 1);
  const maxRow = Math.max(0, Math.ceil((2 * viewportHeight) / size) - 1);
  const titleWidth = viewportWidth >= 640 ? 560 : 360;
  const titleHeight = viewportWidth >= 640 ? 192 : 120;
  const centerX = viewportWidth / 2;
  const centerY = viewportHeight / 2;
  const titleLeft = centerX - titleWidth / 2;
  const titleRight = centerX + titleWidth / 2;
  const titleTop = centerY - titleHeight / 2;
  const titleBottom = centerY + titleHeight / 2;
  const layerTop = -0.3 * viewportHeight;
  const skew = Math.tan(SKEW_RADIANS);
  const quadrants: Array<Array<LibraryIconCellPosition>> = [[], [], [], []];

  for (let row = 0; row <= maxRow; row += 1) {
    for (let column = 0; column <= maxColumn; column += 1) {
      const cellCenterX = column * size + half;
      const pageCenterY =
        row * size + half + layerTop + skew * (cellCenterX - centerX);
      if (
        cellCenterX - half < 0 ||
        cellCenterX + half > viewportWidth ||
        pageCenterY - half < 0 ||
        pageCenterY + half > viewportHeight
      ) {
        continue;
      }

      const unskewedY = pageCenterY - skew * (cellCenterX - centerX);
      const cellLeft = cellCenterX - half;
      const cellRight = cellCenterX + half;
      const cellTop = unskewedY - half;
      const cellBottom = unskewedY + half;

      const overlapsPaddedTitle =
        cellRight > titleLeft - TITLE_GAP &&
        cellLeft < titleRight + TITLE_GAP &&
        cellBottom > titleTop - TITLE_GAP &&
        cellTop < titleBottom + TITLE_GAP;
      if (overlapsPaddedTitle) continue;

      const gapX = Math.max(titleLeft - cellRight, 0, cellLeft - titleRight);
      const gapY = Math.max(titleTop - cellBottom, 0, cellTop - titleBottom);
      if (Math.max(gapX, gapY) > MAX_TITLE_GAP) continue;

      const quadrant =
        (unskewedY >= centerY ? 2 : 0) + (cellCenterX >= centerX ? 1 : 0);
      quadrants[quadrant]?.push({ column, row });
    }
  }

  const cells: Array<LibraryIconCellPosition> = [];
  const used = new Set<string>();
  const pick = (
    pool: Array<LibraryIconCellPosition>,
  ): LibraryIconCellPosition | undefined => {
    const available = pool.filter(
      (cell) => !used.has(`${cell.column}-${cell.row}`),
    );
    if (available.length === 0) return undefined;
    const index = Math.min(
      available.length - 1,
      Math.floor(random() * available.length),
    );
    return available[index];
  };

  for (const quadrant of quadrants) {
    const cell = pick(quadrant);
    if (!cell) continue;
    used.add(`${cell.column}-${cell.row}`);
    cells.push(cell);
  }

  const allCells = quadrants.flat();
  while (cells.length < 4) {
    const cell = pick(allCells);
    if (!cell) break;
    used.add(`${cell.column}-${cell.row}`);
    cells.push(cell);
  }

  return cells;
}
