"use client";

import { useEffect, useState } from "react";

/**
 * Shows a skeleton only if `loaded` stays false past `delayMs` — an
 * already-cached resource that resolves immediately never flashes one.
 */
export function useMediaSkeleton(loaded: boolean, delayMs = 200): boolean {
  const [showSkeleton, setShowSkeleton] = useState(false);

  useEffect(() => {
    if (loaded) {
      setShowSkeleton(false);
      return;
    }
    const timer = setTimeout(() => setShowSkeleton(true), delayMs);
    return () => clearTimeout(timer);
  }, [loaded, delayMs]);

  return showSkeleton && !loaded;
}
