"use client";

import { useEffect, useSyncExternalStore } from "react";
import { loaderGlyphs } from "@/content/loader";
import { gsap, MOTION_ALLOWED, useGSAP } from "@/lib/motion";
import { waitForFirstScreen } from "@/lib/pageLoading";
import { INITIAL_READY_PAUSE_MS } from "./constants";
import { LoaderOverlay } from "./LoaderOverlay";
import { NavigationLoader } from "./NavigationLoader";
import {
  beginInitial,
  finishInitial,
  getLoaderSnapshot,
  markInitialLoadComplete,
  setLoaderProgress,
  subscribeLoader,
} from "./loaderController";

export function SiteLoader() {
  const snapshot = useSyncExternalStore(subscribeLoader, getLoaderSnapshot, getLoaderSnapshot);

  useEffect(() => {
    if (document.documentElement.dataset.loading === undefined) {
      markInitialLoadComplete();
    }
  }, []);

  useGSAP((_context, contextSafe) => {
    const page = document.documentElement.dataset;
    if (page.loading === undefined) return;

    const canMove = window.matchMedia(MOTION_ALLOWED).matches;
    beginInitial(loaderGlyphs.initial);
    const shown = { share: 0 };
    let isCancelled = false;

    const moveTo = contextSafe!((share: number) =>
      gsap.to(shown, {
        share,
        duration: canMove ? 0.45 : 0,
        ease: "power2.out",
        overwrite: true,
        onUpdate: () => setLoaderProgress(shown.share),
      }),
    );

    void waitForFirstScreen((share) => {
      if (!isCancelled) moveTo(share);
    }).then(async () => {
      if (isCancelled) return;
      await new Promise((resolve) => setTimeout(resolve, canMove ? INITIAL_READY_PAUSE_MS : 0));
      if (isCancelled) return;
      finishInitial(canMove, () => {});
    });

    return () => {
      isCancelled = true;
    };
  });

  const showOverlay = snapshot.phase === "active" || snapshot.phase === "leaving";

  return (
    <>
      {showOverlay ? (
        <LoaderOverlay
          glyph={snapshot.glyph}
          progress={snapshot.progress}
          phase={snapshot.phase === "leaving" ? "leaving" : "active"}
          mode={snapshot.mode}
        />
      ) : null}
      <NavigationLoader />
    </>
  );
}
