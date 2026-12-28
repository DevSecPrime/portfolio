"use client";

import Lenis from "lenis";
import { gsap, MOTION_MOUSE, ScrollTrigger, useGSAP } from "@/lib/motion";

/** Smooths the mouse wheel. Touch scrolling and reduced motion keep the browser's own scrolling. */
export function SmoothScroll() {
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_MOUSE, () => {
      // One clock for both libraries: GSAP's ticker also moves Lenis.
      const lenis = new Lenis({ autoRaf: false });
      const update = (time: number) => lenis.raf(time * 1000);

      lenis.on("scroll", () => ScrollTrigger.update());
      gsap.ticker.add(update);
      gsap.ticker.lagSmoothing(0);

      return () => {
        gsap.ticker.remove(update);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
      };
    });
  });

  return null;
}
