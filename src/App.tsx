import { useMemo } from "react";
import { AnimatedGridPatternDemo } from "@/components/animated-grid-pattern-demo";
import { CopyLinkButton } from "@/components/copy-link-button";
import { LibraryIconCell } from "@/components/library-icon-cell";
import { WorkspaceTitle } from "@/components/workspace-title";
import { useViewportSize } from "@/hooks/use-viewport-size";
import {
  getCopyLinkCell,
  getGridCellPagePosition,
  getLibraryIconCells,
} from "@/lib/library-icon-cell";
import "./App.css";

function App() {
  const { width, height } = useViewportSize();
  const cells = useMemo(
    () => getLibraryIconCells(width, height),
    [width, height],
  );
  const copyLinkPosition = useMemo(
    () =>
      getGridCellPagePosition(getCopyLinkCell(width, height), width, height),
    [width, height],
  );

  return (
    <main className="bg-background relative h-dvh w-full overflow-hidden">
      <AnimatedGridPatternDemo cells={cells} />
      <div
        className="pointer-events-auto absolute z-20 flex -translate-x-1/2 -translate-y-1/2 justify-center"
        style={{ left: copyLinkPosition.x, top: copyLinkPosition.y }}
      >
        <CopyLinkButton />
      </div>
      <LibraryIconCell cells={cells} />
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        <WorkspaceTitle />
      </div>
    </main>
  );
}

export default App;
