"use client";

import { useRef } from "react";
import { gsap, MOTION_DESKTOP, useGSAP } from "@/lib/motion";
import { createSmokeRenderer } from "../smokeRenderer";

/** Moving smoke behind the opening, on large screens only. Phones and reduced motion keep the still smoke. */
export function Smoke() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_DESKTOP, () => {
      const canvas = canvasRef.current;
      const renderer = canvas && createSmokeRenderer(canvas);
      if (!renderer) return;

      let isOnScreen = false;
      let frame = 0;
      // Smoke is slow, so every fourth frame is enough. Hidden tabs stop the ticker by themselves.
      const draw = (time: number) => {
        if (isOnScreen && frame++ % 4 === 0) renderer.draw(time);
      };

      const visibility = new IntersectionObserver(([entry]) => {
        isOnScreen = entry?.isIntersecting ?? false;
      });
      const size = new ResizeObserver(() => renderer.resize());
      visibility.observe(canvas);
      size.observe(canvas);
      gsap.ticker.add(draw);
      gsap.fromTo(canvas, { opacity: 0 }, { opacity: 1, duration: 1.5 });

      return () => {
        gsap.ticker.remove(draw);
        visibility.disconnect();
        size.disconnect();
        renderer.dispose();
      };
    });
  });

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 size-full opacity-0"
    />
  );
}
