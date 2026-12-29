"use client";

import { useRef } from "react";
import { Enso } from "@/components/art/Enso";
import { gsap, MOTION_ALLOWED, useGSAP } from "@/lib/motion";
import { waitForFirstScreen } from "@/lib/pageLoading";

/** Matches the longest "leaving" transition in globals.css. */
const LEAVE_TIME = 800;

/**
 * Shown only on the first visit to a page, never when moving around the site. A brush circle is painted as the
 * files the first screen needs arrive, and the sun fills it.
 */
export function SiteLoader() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP((_context, contextSafe) => {
    const page = document.documentElement.dataset;
    const loader = root.current;
    if (page.loading === undefined || !loader) return;

    const canMove = window.matchMedia(MOTION_ALLOWED).matches;
    const shown = { share: 0 };
    let isCancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const draw = () => {
      loader.style.setProperty("--drawn", String(shown.share));
      loader.setAttribute("aria-valuenow", String(Math.round(shown.share * 100)));
    };
    const moveTo = contextSafe!((share: number) =>
      gsap.to(shown, {
        share,
        duration: canMove ? 0.5 : 0,
        ease: "power2.out",
        overwrite: true,
        onUpdate: draw,
      }),
    );
    const open = () => {
      if (isCancelled) return;
      if (!canMove) {
        delete page.loading;
        return;
      }
      page.loading = "leaving";
      timer = setTimeout(() => delete page.loading, LEAVE_TIME);
    };

    void waitForFirstScreen((share) => {
      if (!isCancelled) moveTo(share);
    }).then(() => {
      // Lets the stroke finish before the page opens.
      if (!isCancelled) timer = setTimeout(open, canMove ? 500 : 0);
    });

    return () => {
      isCancelled = true;
      clearTimeout(timer);
    };
  });

  return (
    <div
      ref={root}
      role="progressbar"
      aria-label="Loading the page"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
      className="loader"
      style={{ "--drawn": 0 }}
    >
      <div className="loader-mark relative grid size-[min(18rem,60vw)] place-items-center">
        <Enso className="absolute inset-0 text-paper" />
        <span
          className="size-[46%] rounded-full bg-vermilion"
          style={{ transform: "scale(var(--drawn))" }}
        />
      </div>
    </div>
  );
}
