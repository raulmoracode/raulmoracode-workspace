import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import {
  LIBRARY_ICON_CELL_RADIUS,
  type LibraryIconCellPosition,
} from "@/lib/library-icon-cell";

type AnimatedGridPatternDemoProps = {
  focusCells: Array<LibraryIconCellPosition>;
};

export function AnimatedGridPatternDemo({
  focusCells,
}: AnimatedGridPatternDemoProps) {
  return (
    <div className="bg-background relative h-screen w-full overflow-hidden">
      <AnimatedGridPattern
        data-testid="animated-grid-pattern"
        numSquares={50}
        maxOpacity={0.1}
        duration={3}
        repeatDelay={1}
        focusCells={focusCells}
        focusRadius={LIBRARY_ICON_CELL_RADIUS}
        interactive
        className="inset-x-0 inset-y-[-30%] h-[200%] skew-y-12"
      />
    </div>
  );
}
