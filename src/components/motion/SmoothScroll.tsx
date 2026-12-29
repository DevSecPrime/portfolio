"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, MOTION_ALLOWED, ScrollTrigger, useGSAP } from "@/lib/motion";
import { getSectionLink } from "./sectionLink";

/** Starts fast and settles softly. */
const easeOutQuart = (progress: number) => 1 - (1 - progress) ** 4;

/** Longer trips take longer, but never so long that the visitor has to wait. */
function getDuration(distance: number): number {
  return gsap.utils.clamp(0.8, 1.6, Math.abs(distance) / 3000);
}

/**
 * The only thing on the site that moves the scroll position. It smooths the mouse wheel and takes every link
 * to a section of the current page there smoothly. Touch scrolling stays the browser's own, and the wheel always
 * stops a running scroll.
 */
export function SmoothScroll() {
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_ALLOWED, () => {
      // One clock for both libraries: GSAP's ticker also moves Lenis.
      const lenis = new Lenis({ autoRaf: false });
      const update = (time: number) => lenis.raf(time * 1000);
      // Going back or forward restores the old position. A scroll that is still running must not fight it.
      const stopRunningScroll = () => {
        lenis.stop();
        lenis.start();
      };

      lenis.on("scroll", () => ScrollTrigger.update());
      gsap.ticker.add(update);
      gsap.ticker.lagSmoothing(0);
      window.addEventListener("popstate", stopRunningScroll);

      return () => {
        window.removeEventListener("popstate", stopRunningScroll);
        gsap.ticker.remove(update);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
      };
    });
  });

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = getSectionLink(event);
      if (!link) return;
      const { target, hash } = link;

      event.preventDefault();
      if (hash !== location.hash) history.pushState(null, "", location.pathname + hash);

      const arrive = () => {
        target.scrollIntoView();
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      };

      // Waits one frame, because the phone menu closes on the same click and gives the page its scrolling back.
      requestAnimationFrame(() => {
        const lenis = Lenis.get(document.documentElement);
        if (!lenis) {
          arrive();
          return;
        }
        lenis.scrollTo(target, {
          duration: getDuration(target.getBoundingClientRect().top),
          easing: easeOutQuart,
          onComplete: arrive,
        });
      });
    };

    // Capture, so this runs before Next.js handles the same click.
    window.addEventListener("click", onClick, { capture: true });
    return () => window.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
