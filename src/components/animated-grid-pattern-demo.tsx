import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { useLibraryIconCellPosition } from "@/hooks/use-library-icon-cell-position";
import { LIBRARY_ICON_CELL_RADIUS } from "@/lib/library-icon-cell";

export function AnimatedGridPatternDemo() {
  const { column, row } = useLibraryIconCellPosition();

  return (
    <div className="bg-background relative h-screen w-full overflow-hidden">
      <AnimatedGridPattern
        data-testid="animated-grid-pattern"
        numSquares={50}
        maxOpacity={0.1}
        duration={3}
        repeatDelay={1}
        focusCell={{ column, row, radius: LIBRARY_ICON_CELL_RADIUS }}
        interactive
        className="inset-x-0 inset-y-[-30%] h-[200%] skew-y-12"
      />
    </div>
  );
}
