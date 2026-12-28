"use client";

import { useRef } from "react";
import { gsap, MOTION_ALLOWED, useGSAP } from "@/lib/motion";

type EnergyLineProps = {
  className?: string;
};

/** The line of energy: grows downwards through its parent while the visitor scrolls. */
export function EnergyLine({ className = "" }: EnergyLineProps) {
  const line = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_ALLOWED, () => {
      gsap.from(line.current, {
        scaleY: 0,
        ease: "none",
        scrollTrigger: {
          trigger: line.current?.parentElement,
          start: "top 65%",
          end: "bottom 65%",
          scrub: 0.4,
        },
      });
    });
  });

  return (
    <span
      ref={line}
      aria-hidden="true"
      className={`pointer-events-none absolute top-0 h-full w-[3px] origin-top bg-accent ${className}`}
    />
  );
}
