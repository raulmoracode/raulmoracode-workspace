import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";

export function AnimatedGridPatternDemo() {
  return (
    <div className="bg-background relative h-screen w-full overflow-hidden">
      <AnimatedGridPattern
        data-testid="animated-grid-pattern"
        numSquares={50}
        maxOpacity={0.1}
        duration={3}
        repeatDelay={1}
        interactive
        className="inset-x-0 inset-y-[-30%] h-[200%] skew-y-12"
      />
    </div>
  );
}
