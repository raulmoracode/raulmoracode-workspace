import { useMemo } from "react";
import { AnimatedGridPatternDemo } from "@/components/animated-grid-pattern-demo";
import { LibraryIconCell } from "@/components/library-icon-cell";
import { ShareButton } from "@/components/share-button";
import { WorkspaceTitle } from "@/components/workspace-title";
import { useViewportSize } from "@/hooks/use-viewport-size";
import {
  getGridCellPagePosition,
  getLibraryIconCells,
  getShareCell,
} from "@/lib/library-icon-cell";
import "./App.css";

function App() {
  const { width, height } = useViewportSize();
  const cells = useMemo(
    () => getLibraryIconCells(width, height),
    [width, height],
  );
  const sharePosition = useMemo(
    () => getGridCellPagePosition(getShareCell(width, height), width, height),
    [width, height],
  );

  return (
    <main className="bg-background relative h-dvh w-full overflow-hidden">
      <AnimatedGridPatternDemo cells={cells} />
      <div
        className="pointer-events-auto absolute z-20 flex -translate-x-1/2 -translate-y-1/2 justify-center"
        style={{ left: sharePosition.x, top: sharePosition.y }}
      >
        <ShareButton />
      </div>
      <LibraryIconCell cells={cells} />
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        <WorkspaceTitle />
      </div>
    </main>
  );
}

export default App;
