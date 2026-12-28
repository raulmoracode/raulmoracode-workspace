export const LIBRARY_ICON_CELL_SIZE = 40;
export const LIBRARY_ICON_CELL_RADIUS = 4;

export type LibraryIconCellPosition = {
  column: number;
  row: number;
};

/**
 * Picks the grid cell just above the workspace title, mirroring the grid
 * layer geometry (`top: -30%`, `height: 200%`, `skewY(12deg)`) and the
 * responsive title height (`text-6xl` below 640px, `text-8xl` from 640px).
 */
export function getLibraryIconCellPosition(
  viewportWidth: number,
  viewportHeight: number,
): LibraryIconCellPosition {
  const size = LIBRARY_ICON_CELL_SIZE;
  const column = Math.max(0, Math.round((viewportWidth / 2 - size / 2) / size));
  const cellCenterX = column * size + (size - 1) / 2;
  const titleHalfHeight = viewportWidth >= 640 ? 96 : 60;
  const layerTop = -0.3 * viewportHeight;
  const skewOffset =
    Math.tan((12 * Math.PI) / 180) * (cellCenterX - viewportWidth / 2);
  const targetCenterY = viewportHeight / 2 - titleHalfHeight - 65;
  const localY = targetCenterY - layerTop - skewOffset;
  const row = Math.max(0, Math.round((localY - (size - 1) / 2) / size));

  return { column, row };
}
