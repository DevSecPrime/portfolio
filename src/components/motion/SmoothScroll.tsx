"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { homeSectionIds } from "@/content/site";
import { getSectionAtMiddle } from "@/lib/sectionInView";
import { gsap, MOTION_ALLOWED, ScrollTrigger, useGSAP } from "@/lib/motion";
import { NAV_MIN_DISPLAY_MS } from "./loader/constants";
import {
  beginNav,
  finishNav,
  isInitialLoadComplete,
  registerScrollCancel,
  setLoaderProgress,
  shouldSkipSectionNav,
} from "./loader/loaderController";
import { parseSamePageSectionLink } from "./loader/parseSiteLink";

/** Starts fast and settles softly. */
const easeOutQuart = (progress: number) => 1 - (1 - progress) ** 4;

/** Longer trips take longer, but never so long that the visitor has to wait. */
function getDuration(distance: number): number {
  return gsap.utils.clamp(0.8, 1.8, Math.abs(distance) / 2500);
}

/**
 * The only thing on the site that moves the scroll position. It smooths the mouse wheel and takes every link
 * to a section of the current page there smoothly. Touch scrolling stays the browser's own.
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

      registerScrollCancel(stopRunningScroll);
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
      const parsed = parseSamePageSectionLink(event);
      if (!parsed) return;
      const { target, hash } = parsed;

      const current = getSectionAtMiddle(homeSectionIds);
      if (
        parsed.sectionId &&
        shouldSkipSectionNav(parsed.sectionId, hash || `#${parsed.sectionId}`, current)
      ) {
        return;
      }

      event.preventDefault();
      if (hash !== location.hash) history.pushState(null, "", location.pathname + hash);

      const canMove = window.matchMedia(MOTION_ALLOWED).matches;
      const useLoader = canMove && isInitialLoadComplete();
      const generation = useLoader ? beginNav(parsed.glyph) : 0;
      const startedAt = Date.now();

      const focusTarget = () => {
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      };

      requestAnimationFrame(() => {
        const lenis = Lenis.get(document.documentElement);
        if (lenis && canMove) {
          const distance = target.getBoundingClientRect().top;
          const duration = getDuration(distance);
          const progress = { value: useLoader ? 0.08 : 1 };

          if (useLoader) {
            gsap.to(progress, {
              value: 0.92,
              duration,
              ease: "power2.out",
              overwrite: true,
              onUpdate: () => setLoaderProgress(progress.value),
            });
          }

          lenis.scrollTo(target, {
            duration,
            easing: easeOutQuart,
            onComplete: () => {
              target.scrollIntoView();
              if (!useLoader) {
                focusTarget();
                return;
              }
              void (async () => {
                setLoaderProgress(1);
                const elapsed = Date.now() - startedAt;
                if (elapsed < NAV_MIN_DISPLAY_MS) {
                  await new Promise((resolve) => setTimeout(resolve, NAV_MIN_DISPLAY_MS - elapsed));
                }
                finishNav(true, generation, focusTarget);
              })();
            },
          });
        } else {
          target.scrollIntoView();
          if (useLoader) finishNav(false, generation, focusTarget);
          else focusTarget();
        }
      });
    };

    window.addEventListener("click", onClick, { capture: true });
    return () => window.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
