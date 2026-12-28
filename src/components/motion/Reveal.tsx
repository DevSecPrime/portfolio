"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_ALLOWED, useGSAP } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Move the direct children in one after another instead of the whole block at once. */
  stagger?: boolean;
};

/** Brings its content in once, the first time it is scrolled into view. Without JavaScript nothing is hidden. */
export function Reveal({ children, className, stagger = false }: RevealProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_ALLOWED, () => {
        const element = root.current;
        // Content that is already on screen, for example after a menu jump, must not flash.
        if (!element || element.getBoundingClientRect().top < window.innerHeight) return;

        gsap.from(stagger ? element.children : element, {
          autoAlpha: 0,
          y: 32,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
