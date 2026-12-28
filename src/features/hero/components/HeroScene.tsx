"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_DESKTOP, useGSAP } from "@/lib/motion";

/** Gives the opening depth: the sun, the strike and the figure move at different speeds while scrolling. */
export function HeroScene({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_DESKTOP, () => {
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.4,
            },
          })
          .to("[data-depth=sun]", { yPercent: 28 }, 0)
          .to("[data-depth=strike]", { yPercent: 12 }, 0)
          .to("[data-depth=figure]", { yPercent: 5 }, 0);
      });
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
