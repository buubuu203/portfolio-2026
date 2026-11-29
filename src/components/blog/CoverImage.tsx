"use client";

import { useState } from "react";
import { useMediaSkeleton } from "@/lib/useMediaSkeleton";

export function CoverImage({ src }: { src: string }) {
  const [loaded, setLoaded] = useState(false);
  const showSkeleton = useMediaSkeleton(loaded);

  return (
    <div
      className="relative mt-6 aspect-video w-full max-w-2xl overflow-hidden sm:mt-8"
      style={{ borderRadius: "var(--radius-card)" }}
      aria-busy={!loaded ? "true" : undefined}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        className="h-full w-full object-cover"
        onLoad={() => setLoaded(true)}
      />
      {showSkeleton && <div className="media-skeleton skeleton-light" aria-hidden="true" />}
    </div>
  );
}
