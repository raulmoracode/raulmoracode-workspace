import { AnimatedGridPatternDemo } from "@/components/animated-grid-pattern-demo";
import { WorkspaceTitle } from "@/components/workspace-title";
import "./App.css";

function App() {
  return (
    <div className="relative">
      <AnimatedGridPatternDemo />
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        <WorkspaceTitle />
      </div>
    </div>
  );
}

export default App;
