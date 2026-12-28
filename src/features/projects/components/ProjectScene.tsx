"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_DESKTOP, useGSAP } from "@/lib/motion";

/**
 * Cuts the project open along a diagonal when it arrives. On large screens the panel then stays in place for
 * a moment while the visitor scrolls. That part is plain CSS (sticky), so scrolling is never taken over.
 */
export function ProjectScene({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_DESKTOP, () => {
      gsap.fromTo(
        panel.current,
        { clipPath: "polygon(100% 0%, 100% 0%, 0% 100%, 0% 100%)" },
        {
          clipPath: "polygon(0% 0%, 200% 0%, 100% 100%, -100% 100%)",
          duration: 1.1,
          ease: "power3.inOut",
          clearProps: "clipPath",
          scrollTrigger: { trigger: root.current, start: "top 55%", once: true },
        },
      );
    });
  });

  return (
    <div ref={root} className="mb-6 tall-desktop:mb-10 tall-desktop:h-[135svh]">
      <div
        ref={panel}
        className="relative overflow-hidden bg-ink-raised tall-desktop:sticky tall-desktop:top-16 tall-desktop:h-[calc(100svh-4rem)]"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 700"
          preserveAspectRatio="none"
          className="absolute inset-0 size-full"
        >
          <path d="M1200 0L1200 260L960 700L700 700Z" className="fill-accent opacity-25" />
          <path d="M1200 0L1200 14L708 700L700 700Z" className="hidden fill-accent lg:block" />
        </svg>
        <div className="relative h-full">{children}</div>
      </div>
    </div>
  );
}
