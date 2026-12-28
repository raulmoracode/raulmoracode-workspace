import { useEffect, useState } from "react";
import { getLibraryIconCells } from "@/lib/library-icon-cell";

export function useLibraryIconCells() {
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

  return getLibraryIconCells(viewport.width, viewport.height);
}
