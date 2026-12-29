"use client";

import { useRef, type ReactNode } from "react";
import {
  gsap,
  MOTION_ALLOWED,
  MOTION_DESKTOP,
  MOTION_MOUSE,
  SCROLL_TOGGLE,
  useGSAP,
} from "@/lib/motion";

type ProjectSceneProps = {
  children: ReactNode;
  /** Turns the diagonal around, so two projects in a row do not look the same */
  isMirrored: boolean;
};

/**
 * Cuts the project open along a diagonal when it arrives. On large screens the panel then stays in place for
 * a moment while the visitor scrolls. That part is plain CSS (sticky), so scrolling is never taken over.
 * The drawing inside is drawn line by line, and its layers (`data-layer`) shift with the mouse to give depth.
 */
export function ProjectScene({ children, isMirrored }: ProjectSceneProps) {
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
          scrollTrigger: {
            trigger: root.current,
            start: "top 55%",
            toggleActions: SCROLL_TOGGLE,
          },
        },
      );
    });

    gsap.matchMedia().add(MOTION_ALLOWED, () => {
      gsap.fromTo(
        root.current!.querySelectorAll("[data-draw]"),
        { strokeDasharray: 1, strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          duration: 1.6,
          stagger: 0.06,
          delay: 0.3,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: root.current,
            start: "top 55%",
            toggleActions: SCROLL_TOGGLE,
          },
        },
      );
    });

    gsap.matchMedia().add(MOTION_MOUSE, () => {
      const element = root.current!;
      const layers = [...element.querySelectorAll<SVGElement>("[data-layer]")].map((layer) => ({
        reach: Number(layer.dataset.layer),
        moveX: gsap.quickTo(layer, "x", { duration: 0.7, ease: "power3" }),
        moveY: gsap.quickTo(layer, "y", { duration: 0.7, ease: "power3" }),
      }));
      const onMove = (event: PointerEvent) => {
        const x = event.clientX / window.innerWidth - 0.5;
        const y = event.clientY / window.innerHeight - 0.5;
        layers.forEach(({ reach, moveX, moveY }) => {
          moveX(x * reach);
          moveY(y * reach);
        });
      };
      element.addEventListener("pointermove", onMove, { passive: true });
      return () => element.removeEventListener("pointermove", onMove);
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
          className={`absolute inset-0 size-full ${isMirrored ? "-translate-x-[24%] -scale-x-100" : ""}`}
        >
          <path d="M1200 0L1200 260L960 700L700 700Z" className="fill-accent opacity-15" />
          <path d="M1200 0L1200 14L708 700L700 700Z" className="hidden fill-accent lg:block" />
        </svg>
        <div className="relative h-full">{children}</div>
      </div>
    </div>
  );
}
