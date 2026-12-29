"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_DESKTOP, MOTION_MOUSE, useGSAP } from "@/lib/motion";

/** How far each layer follows the mouse, in pixels. Far layers move against it, near ones with it. */
const POINTER_REACH = { sun: -14, ring: -26, strike: 10, figure: 20 };

/** Gives the opening depth: its layers move at different speeds while scrolling and shift with the mouse. */
export function HeroScene({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_DESKTOP, () => {
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.4,
            },
          })
          .to("[data-depth=sun]", { yPercent: 28 }, 0)
          .to("[data-depth=ring]", { yPercent: 18 }, 0)
          .to("[data-ring]", { rotation: 80, svgOrigin: "200 200" }, 0)
          .to("[data-depth=strike]", { yPercent: 12 }, 0)
          .to("[data-depth=figure]", { yPercent: 5 }, 0);
      });

      gsap.matchMedia().add(MOTION_MOUSE, () => {
        const layers = Object.entries(POINTER_REACH).map(([name, reach]) => ({
          reach,
          moveX: gsap.quickTo(`[data-depth=${name}]`, "x", { duration: 0.9, ease: "power3" }),
        }));
        const onMove = (event: PointerEvent) => {
          const fromCenter = event.clientX / window.innerWidth - 0.5;
          layers.forEach(({ reach, moveX }) => {
            moveX(fromCenter * reach);
          });
        };
        const element = root.current;
        element?.addEventListener("pointermove", onMove, { passive: true });
        return () => element?.removeEventListener("pointermove", onMove);
      });
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
