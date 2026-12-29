"use client";

import { useRef } from "react";
import { gsap, MOTION_ALLOWED, SCROLL_TOGGLE, useGSAP } from "@/lib/motion";

/** A point on the timeline. Its flame lights up when the energy line reaches it. */
export function FlameNode() {
  const flame = useRef<SVGSVGElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_ALLOWED, () => {
      gsap.fromTo(
        flame.current,
        { scale: 0, transformOrigin: "50% 100%" },
        {
          scale: 1,
          duration: 0.6,
          ease: "back.out(2.5)",
          scrollTrigger: {
            trigger: flame.current?.parentElement,
            start: "top 65%",
            toggleActions: SCROLL_TOGGLE,
          },
        },
      );
    });
  });

  return (
    <span aria-hidden="true" className="absolute -top-2 left-0 block h-11 w-8 bg-ink">
      <svg ref={flame} viewBox="0 0 32 44" className="size-full">
        <path
          d="M16 1C18 10 28 15 28 28C28 38 22 43 16 43C9 43 4 37 4 29C4 23 7 20 9 15C11 18 12 20 14 20C17 15 13 9 16 1Z"
          className="fill-accent"
        />
        <path
          d="M17 22C18 27 22 29 22 34C22 39 19 41 16 41C12 41 10 38 10 35C10 31 13 30 14 27C15 29 16 26 17 22Z"
          className="fill-paper"
        />
      </svg>
    </span>
  );
}
