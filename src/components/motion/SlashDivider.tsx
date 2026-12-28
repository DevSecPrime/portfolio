"use client";

import { useRef } from "react";
import { gsap, MOTION_ALLOWED, useGSAP } from "@/lib/motion";

/** The energy line crossing the page between two sections as one quick cut. Decoration only. */
export function SlashDivider() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_ALLOWED, () => {
      gsap.fromTo(
        root.current,
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 0.7,
          ease: "power4.inOut",
          scrollTrigger: { trigger: root.current, start: "top 80%", once: true },
        },
      );
    });
  });

  return (
    <div ref={root} aria-hidden="true" data-accent="energy" className="h-24 md:h-40 lg:h-56">
      <svg viewBox="0 0 1200 200" preserveAspectRatio="none" className="size-full">
        <path d="M0 192C300 176 760 118 1200 6C800 132 330 188 0 197Z" className="fill-accent" />
        {["M260 160C560 128 820 82 1040 28", "M420 184C640 164 860 122 1120 56"].map((line) => (
          <path
            key={line}
            d={line}
            vectorEffect="non-scaling-stroke"
            className="fill-none stroke-paper stroke-1"
          />
        ))}
      </svg>
    </div>
  );
}
