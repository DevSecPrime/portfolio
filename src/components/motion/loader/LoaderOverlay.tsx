"use client";

import { useEffect, useRef } from "react";

type LoaderOverlayProps = {
  glyph: string;
  progress: number;
  phase: "active" | "leaving";
  mode: "initial" | "nav" | null;
};

export function LoaderOverlay({ glyph, progress, phase, mode }: LoaderOverlayProps) {
  const root = useRef<HTMLDivElement>(null);
  const percent = Math.round(progress * 100);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    element.style.setProperty("--progress", String(progress));
    element.setAttribute("aria-valuenow", String(percent));
  }, [progress, percent]);

  return (
    <div
      ref={root}
      role="progressbar"
      aria-label={mode === "nav" ? "Moving to a section" : "Loading the page"}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      aria-hidden={phase === "leaving" ? undefined : undefined}
      className={`preloader preloader-kanji ${phase === "leaving" ? "preloader-kanji-leaving" : ""}`}
      data-loader-mode={mode ?? undefined}
    >
      <div className="preloader-backdrop" />
      <div className="preloader-kanji-content">
        <span className="preloader-kanji-glyph text-outline" aria-hidden="true">
          {glyph}
        </span>
        <span className="preloader-kanji-glyph preloader-kanji-fill" aria-hidden="true">
          {glyph}
        </span>
        <span className="sr-only">{glyph}</span>
      </div>
    </div>
  );
}
