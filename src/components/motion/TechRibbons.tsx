"use client";

import { useRef } from "react";
import { gsap, MOTION_ALLOWED, useGSAP } from "@/lib/motion";

const styles = [
  "z-10 rotate-[-4deg] bg-flame text-ink",
  "rotate-[3deg] border-y-2 border-energy bg-ink text-energy neon-box",
];

/**
 * Two crossed ribbons with the technologies of the projects that follow. They slide only while the visitor
 * scrolls. Decoration only: the same names are listed with each project.
 */
export function TechRibbons({ items }: { items: string[][] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_ALLOWED, () => {
        gsap.utils.toArray<HTMLElement>("[data-ribbon]").forEach((ribbon, index) => {
          const [from, to] = index % 2 === 0 ? [0, -22] : [-22, 0];
          gsap.fromTo(
            ribbon,
            { xPercent: from },
            {
              xPercent: to,
              ease: "none",
              scrollTrigger: {
                trigger: root.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.5,
              },
            },
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      aria-hidden="true"
      data-accent="energy"
      className="relative grid h-56 grid-cols-[minmax(0,1fr)] items-center overflow-hidden select-none md:h-80"
    >
      {items.slice(0, styles.length).map((words, index) => (
        <div
          key={words.join()}
          className={`relative col-start-1 row-start-1 -mx-8 py-3 md:py-5 ${styles[index]}`}
        >
          <div
            data-ribbon
            className="flex w-max font-display text-2xl whitespace-nowrap md:text-5xl"
          >
            {/* Repeated, so the ribbon never runs out on a wide screen. */}
            {[0, 1, 2].map((copy) => (
              <span key={copy}>
                {words.map((word) => (
                  <span key={word}>
                    {word}
                    <span className="mx-4 md:mx-7">/</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
