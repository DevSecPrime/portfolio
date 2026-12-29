"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_ALLOWED, SCROLL_TOGGLE, useGSAP } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Move the direct children in one after another instead of the whole block at once. */
  stagger?: boolean;
};

/** Brings its content in when scrolled into view; reverses when scrolling back past the trigger. */
export function Reveal({ children, className, stagger = false }: RevealProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_ALLOWED, () => {
        const element = root.current;
        // Content that is already on screen, for example after a menu jump, must not flash.
        if (!element || element.getBoundingClientRect().top < window.innerHeight) return;

        const targets = stagger ? element.children : element;
        // Only see-through, not hidden, so keyboards and screen readers can still reach it.
        gsap.set(targets, { opacity: 0, y: 32 });
        gsap.to(targets, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: element, start: "top 88%", toggleActions: SCROLL_TOGGLE },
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
