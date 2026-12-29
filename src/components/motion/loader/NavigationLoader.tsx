"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { loaderGlyphs } from "@/content/loader";
import { MOTION_ALLOWED } from "@/lib/motion";
import { waitForMainScreen } from "@/lib/pageLoading";
import { NAV_MIN_DISPLAY_MS } from "./constants";
import {
  beginNav,
  finishNav,
  isInitialLoadComplete,
  setLoaderProgress,
  subscribeInitialComplete,
} from "./loaderController";
import { parseRouteLink } from "./parseSiteLink";

type PendingRoute = {
  generation: number;
  glyph: string;
  hash: string;
  startedAt: number;
};

function glyphForPathname(pathname: string): string {
  if (pathname === "/contact") return loaderGlyphs.contact;
  if (pathname.startsWith("/projects")) return loaderGlyphs.project;
  return loaderGlyphs.home;
}

/**
 * Shows the kanji loader when an internal link changes the pathname (project pages, return home).
 */
export function NavigationLoader() {
  const pathname = usePathname();
  const initialDone = useSyncExternalStore(
    subscribeInitialComplete,
    isInitialLoadComplete,
    () => false,
  );
  const pending = useRef<PendingRoute | null>(null);
  const pathnameRef = useRef(pathname);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!isInitialLoadComplete()) return;
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!window.matchMedia(MOTION_ALLOWED).matches) return;

      const anchor = event.target instanceof Element ? event.target.closest("a") : null;
      if (!anchor || anchor.target) return;

      const route = parseRouteLink(anchor);
      if (!route) return;

      const generation = beginNav(route.glyph);
      pending.current = {
        generation,
        glyph: route.glyph,
        hash: route.hash,
        startedAt: Date.now(),
      };
    };

    window.addEventListener("click", onClick, { capture: true });
    return () => window.removeEventListener("click", onClick, { capture: true });
  }, []);

  useEffect(() => {
    if (!initialDone) return;

    const previous = pathnameRef.current;
    pathnameRef.current = pathname;
    if (previous === pathname) return;

    const canMove = window.matchMedia(MOTION_ALLOWED).matches;
    const routePending = pending.current;
    let generation = routePending?.generation;
    const glyph = routePending?.glyph ?? glyphForPathname(pathname);
    const hash = routePending?.hash ?? window.location.hash;
    const startedAt = routePending?.startedAt ?? Date.now();

    if (!canMove) {
      pending.current = null;
      return;
    }

    if (generation === undefined) {
      generation = beginNav(glyph);
    }

    const activeGeneration = generation;
    let cancelled = false;

    void (async () => {
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

      await waitForMainScreen((share) => {
        if (!cancelled) setLoaderProgress(share);
      });

      const elapsed = Date.now() - startedAt;
      if (elapsed < NAV_MIN_DISPLAY_MS) {
        await new Promise((resolve) => setTimeout(resolve, NAV_MIN_DISPLAY_MS - elapsed));
      }

      finishNav(canMove, activeGeneration, () => {
        if (hash) {
          const target = document.getElementById(hash.slice(1));
          if (target) {
            target.scrollIntoView();
            target.setAttribute("tabindex", "-1");
            target.focus({ preventScroll: true });
          }
        }
        pending.current = null;
      });
    })();

    return () => {
      cancelled = true;
    };
  }, [pathname, initialDone]);

  return null;
}
