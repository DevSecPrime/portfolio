"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_DESKTOP, useGSAP } from "@/lib/motion";

/** The cards stick with CSS. This only lets a card step back while the next one covers it. */
export function CardStack({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(`${MOTION_DESKTOP} and (min-height: 760px)`, () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-card]", root.current);
        cards.slice(0, -1).forEach((card, index) => {
          gsap.to(card.firstElementChild, {
            scale: 0.93,
            opacity: 0.35,
            ease: "none",
            scrollTrigger: {
              trigger: cards[index + 1],
              start: "top bottom",
              end: "top 6rem",
              scrub: true,
            },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="mt-14 space-y-8 lg:mt-20 tall-desktop:space-y-[12vh]">
      {children}
    </div>
  );
}
