import { useMemo } from "react";
import { AnimatedGridPatternDemo } from "@/components/animated-grid-pattern-demo";
import { LibraryIconCell } from "@/components/library-icon-cell";
import { ShareButton } from "@/components/share-button";
import {
  WORKSPACE_TITLE_FONT_SIZE,
  WorkspaceTitle,
} from "@/components/workspace-title";
import { useViewportSize } from "@/hooks/use-viewport-size";
import { getLibraryIconCells } from "@/lib/library-icon-cell";
import "./App.css";

function App() {
  const { width, height } = useViewportSize();
  const cells = useMemo(
    () => getLibraryIconCells(width, height),
    [width, height],
  );

  return (
    <main className="bg-background relative h-dvh w-full overflow-hidden">
      <AnimatedGridPatternDemo cells={cells} />
      <LibraryIconCell cells={cells} />
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        <div
          className="relative"
          style={{ fontSize: WORKSPACE_TITLE_FONT_SIZE }}
        >
          <WorkspaceTitle />
          <div
            className="pointer-events-auto absolute flex -translate-x-1/2 justify-center"
            style={{
              left: "calc(50% + 2.06em)",
              top: "calc(100% + 0.75em)",
            }}
          >
            <ShareButton />
          </div>
        </div>
      </div>
    </main>
  );
}

export default App;
