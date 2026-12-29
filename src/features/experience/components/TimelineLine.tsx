"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_ALLOWED, SCROLL_TOGGLE, useGSAP } from "@/lib/motion";

/** The list and the line beside it. The line grows with the scroll, and each red sun rises as it is reached. */
export function TimelineLine({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_ALLOWED, () => {
        gsap.from("[data-line]", {
          scaleY: 0,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top 65%",
            end: "bottom 65%",
            scrub: 0.3,
          },
        });
        gsap.utils.toArray<HTMLElement>("[data-node]").forEach((node) => {
          gsap.from(node, {
            scale: 0,
            duration: 0.6,
            ease: "back.out(2)",
            scrollTrigger: {
              trigger: node,
              start: "top 66%",
              toggleActions: SCROLL_TOGGLE,
            },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative mt-14 lg:mt-20">
      <span
        aria-hidden="true"
        data-line
        className="absolute top-2 bottom-0 left-[0.5625rem] w-0.5 origin-top bg-ink lg:left-[16.9375rem]"
      />
      <ol className="space-y-20 lg:space-y-28">{children}</ol>
    </div>
  );
}
