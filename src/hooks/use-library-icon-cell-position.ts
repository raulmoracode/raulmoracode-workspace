import { useEffect, useState } from "react";
import { getLibraryIconCellPosition } from "@/lib/library-icon-cell";

export function useLibraryIconCellPosition() {
  const [viewport, setViewport] = useState(() => ({
    width: window.innerWidth,
    height: window.innerHeight,
  }));

  useEffect(() => {
    const handleResize = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return getLibraryIconCellPosition(viewport.width, viewport.height);
}
