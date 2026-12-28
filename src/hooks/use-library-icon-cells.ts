import { useEffect, useState } from "react";
import { getLibraryIconCells } from "@/lib/library-icon-cell";

export function useLibraryIconCells() {
  const [cells, setCells] = useState(() =>
    getLibraryIconCells(window.innerWidth, window.innerHeight),
  );

  useEffect(() => {
    const handleResize = () => {
      setCells(getLibraryIconCells(window.innerWidth, window.innerHeight));
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return cells;
}
