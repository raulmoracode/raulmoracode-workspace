import { useMemo } from "react";
import { AnimatedGridPatternDemo } from "@/components/animated-grid-pattern-demo";
import { LibraryIconCell } from "@/components/library-icon-cell";
import { ShareButton } from "@/components/share-button";
import { WorkspaceTitle } from "@/components/workspace-title";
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
        <div className="flex translate-y-[28px] flex-col items-center gap-4">
          <WorkspaceTitle />
          <ShareButton />
        </div>
      </div>
    </main>
  );
}

export default App;
