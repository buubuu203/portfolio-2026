"use client";

import { useRef, useState } from "react";
import { useMediaSkeleton } from "@/lib/useMediaSkeleton";

export function VideoCard({
  url,
  caption,
  duration,
  isWide,
  visualizer,
}: {
  url: string;
  caption: string | null;
  duration: number;
  isWide: boolean;
  visualizer: "piano" | "layers";
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [dataLoaded, setDataLoaded] = useState(false);
  const showSkeleton = useMediaSkeleton(dataLoaded);

  const posterBg = visualizer === "layers"
    ? "linear-gradient(145deg,#6a6a72,#232326)"
    : "linear-gradient(145deg,#4a4a50,#18181a)";

  const posterUrl = url ? url.replace(/\.mp4$/, "-poster.jpg") : "";
  const mins = Math.floor(duration / 60);
  const secs = duration % 60;
  const durationLabel = `${mins}:${String(secs).padStart(2, "0")}`;

  return (
    <label
      className="vcard glass spring-hover relative block cursor-pointer overflow-hidden"
      style={{
        borderRadius: "var(--radius-inner)",
        width: "100%",
      }}
    >
      <input type="checkbox" aria-label={`Play ${caption ?? "video"}`} />
      <div
        className="poster relative overflow-hidden"
        style={{
          aspectRatio: isWide ? "16/9" : "3/4",
          background: posterBg,
        }}
        aria-busy={url && !dataLoaded ? "true" : undefined}
      >
        {url ? (
          <video
            ref={videoRef}
            src={url}
            poster={posterUrl}
            preload="metadata"
            playsInline
            muted
            loop
            onLoadedData={() => setDataLoaded(true)}
            className="vid absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          visualizer === "piano" ? <PianoVisualizer scale={isWide ? 1 : 0.72} /> : <LayerVisualizer />
        )}

        {url && showSkeleton && (
          <div className="media-skeleton skeleton-dark" aria-hidden="true" />
        )}

        <span
          className="absolute left-[14px] top-[14px] rounded-full border border-white/50 px-3 py-[5px] text-[12px] font-semibold tracking-[.04em] text-white"
          style={{ background: "rgba(255,255,255,.22)" }}
        >
          {visualizer === "piano" ? "Piano" : "3D print"}
        </span>

        <div
          className="pbtn absolute left-1/2 top-[46%] flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60"
          style={{ background: "rgba(255,255,255,.28)", WebkitBackdropFilter: "blur(14px)", backdropFilter: "blur(14px)" }}
        >
          <span className="ic-play">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="#fff" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M8 5l11 7-11 7z" />
            </svg>
          </span>
          <span className="ic-pause">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M8 5v14M16 5v14" />
            </svg>
          </span>
        </div>

        <div
          className="absolute inset-x-0 bottom-0 flex items-center gap-3 px-4 pb-3 text-[13px] font-medium tabular-nums text-white"
          style={{ paddingTop: 30, background: "linear-gradient(transparent,rgba(0,0,0,.55))" }}
        >
          <span className="min-w-[34px]">0:00</span>
          <span className="vbar"><i style={{ "--dur": `${duration}s` } as React.CSSProperties} /></span>
          <span>{durationLabel}</span>
        </div>
      </div>

      {caption && (
        <div className="px-[18px] py-[14px]">
          <p className="text-[17px] font-semibold" style={{ margin: 0 }}>{caption}</p>
        </div>
      )}
    </label>
  );
}

function PianoVisualizer({ scale = 1 }: { scale?: number }) {
  const delays = [0, -0.25, -0.5, -0.75, -1.0, -1.25, -1.5, -0.4, -0.9];
  const blackKeyPositions = [23, 56, 122, 155, 188, 254];

  return (
    <div className="keys absolute inset-x-0 bottom-[44px] top-0 flex items-center justify-center">
      <div className="relative flex gap-[3px]" style={{ transform: `scale(${scale})` }}>
        {delays.map((d, i) => (
          <i key={i} className="wk" style={{ animationDelay: `${d}s` }} />
        ))}
        {blackKeyPositions.map((left) => (
          <b
            key={left}
            className="absolute top-0 h-[58px] w-5 rounded-b-[5px] bg-[#1d1d1f]"
            style={{ left }}
          />
        ))}
      </div>
    </div>
  );
}

function LayerVisualizer() {
  const widths = [200, 170, 140, 110, 80, 50];
  const delays = [0, -0.2, -0.4, -0.6, -0.8, -1.0];

  return (
    <div className="lay absolute inset-x-0 bottom-[44px] top-0 flex flex-col items-center justify-center gap-[5px]">
      {widths.map((w, i) => (
        <i key={i} style={{ "--w": `${w}px`, animationDelay: `${delays[i]}s` } as React.CSSProperties} />
      ))}
    </div>
  );
}
