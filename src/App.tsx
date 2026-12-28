import { AnimatedGridPatternDemo } from "@/components/animated-grid-pattern-demo";
import { LibraryIconCell } from "@/components/library-icon-cell";
import { WorkspaceTitle } from "@/components/workspace-title";
import { useLibraryIconCells } from "@/hooks/use-library-icon-cells";
import "./App.css";

function App() {
  const cells = useLibraryIconCells();

  return (
    <div className="relative">
      <AnimatedGridPatternDemo focusCells={cells} />
      <LibraryIconCell cells={cells} />
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        <WorkspaceTitle />
      </div>
    </div>
  );
}

export default App;
