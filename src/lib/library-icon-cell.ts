export const LIBRARY_ICON_CELL_SIZE = 40;
export const LIBRARY_ICON_CELL_RADIUS = 8;

export type LibraryIconCellPosition = {
  column: number;
  row: number;
};

const SKEW_TANGENT = Math.tan((12 * Math.PI) / 180);
const HALF_CELL = (LIBRARY_ICON_CELL_SIZE - 1) / 2;
const VIEWPORT_MARGIN = 16;
const TOOLTIP_HALF_WIDTH = 72;
const TOOLTIP_MAX_HEIGHT = 60;
const TOOLTIP_GAP = 6;
const LAYER_TOP_RATIO = -0.3;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function getLibraryIconCells(
  viewportWidth: number,
  viewportHeight: number,
): Array<LibraryIconCellPosition> {
  const centerX = viewportWidth / 2;
  const layerTop = LAYER_TOP_RATIO * viewportHeight;
  const minCenterX = VIEWPORT_MARGIN + TOOLTIP_HALF_WIDTH;
  const maxCenterX = viewportWidth - minCenterX;
  const minCenterY =
    VIEWPORT_MARGIN + TOOLTIP_MAX_HEIGHT + TOOLTIP_GAP + HALF_CELL;
  const maxCenterY = viewportHeight - minCenterY;
  const minColumn = Math.ceil(
    (minCenterX - HALF_CELL) / LIBRARY_ICON_CELL_SIZE,
  );
  const maxColumn = Math.floor(
    (maxCenterX - HALF_CELL) / LIBRARY_ICON_CELL_SIZE,
  );

  const leftX = clamp(
    viewportWidth * 0.14,
    minCenterX,
    Math.max(minCenterX, Math.min(centerX, maxCenterX)),
  );
  const rightX = clamp(
    viewportWidth * 0.86,
    Math.min(centerX, maxCenterX),
    Math.max(minCenterX, maxCenterX),
  );
  const topY = viewportHeight * 0.24;
  const bottomY = viewportHeight * 0.76;

  const targets = [
    { x: leftX, y: topY },
    { x: rightX, y: topY },
    { x: leftX, y: bottomY },
    { x: rightX, y: bottomY },
  ];

  return targets.map(({ x, y }) => {
    const column = clamp(
      Math.round((x - HALF_CELL) / LIBRARY_ICON_CELL_SIZE),
      Math.min(minColumn, maxColumn),
      Math.max(minColumn, maxColumn),
    );
    const cellCenterX = column * LIBRARY_ICON_CELL_SIZE + HALF_CELL;
    const baseY = HALF_CELL + layerTop + SKEW_TANGENT * (cellCenterX - centerX);
    const rowMin = Math.ceil((minCenterY - baseY) / LIBRARY_ICON_CELL_SIZE);
    const rowMax = Math.floor((maxCenterY - baseY) / LIBRARY_ICON_CELL_SIZE);
    const desiredRow = Math.round((y - baseY) / LIBRARY_ICON_CELL_SIZE);

    return {
      column,
      row: clamp(
        desiredRow,
        Math.min(rowMin, rowMax),
        Math.max(rowMin, rowMax),
      ),
    };
  });
}
