"use client";

import { useRef } from "react";
import { gsap, MOTION_ALLOWED, useGSAP } from "@/lib/motion";

/** A thin line at the top of the screen that shows how far down the page the visitor is. */
export function ScrollProgress() {
  const line = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_ALLOWED, () => {
      gsap.fromTo(
        line.current,
        { scaleX: 0 },
        { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.2 } },
      );
    });
  });

  return (
    <span
      ref={line}
      aria-hidden="true"
      className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-vermilion"
    />
  );
}
