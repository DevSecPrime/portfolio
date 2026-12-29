"use client";

import { useRef } from "react";
import { gsap, MOTION_MOUSE, useGSAP } from "@/lib/motion";
import { createDoodleTrail } from "./doodleTrail";

/**
 * A neon doodle that follows the mouse. The normal pointer stays, and clicks pass straight through.
 * Touch devices and visitors who ask for less motion never start it. It only works while something is visible.
 */
export function NeonDoodle() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_MOUSE, () => {
      const canvas = canvasRef.current;
      const context = canvas?.getContext("2d");
      if (!canvas || !context) return;

      const trail = createDoodleTrail();
      const scale = Math.min(window.devicePixelRatio, 1.5);
      let frame = 0;

      const resize = () => {
        canvas.width = window.innerWidth * scale;
        canvas.height = window.innerHeight * scale;
      };
      const draw = (time: number) => {
        context.setTransform(scale, 0, 0, scale, 0, 0);
        context.clearRect(0, 0, canvas.width, canvas.height);
        frame = trail.draw(context, time) ? requestAnimationFrame(draw) : 0;
      };
      const onMove = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        trail.add(event.clientX, event.clientY, performance.now());
        frame ||= requestAnimationFrame(draw);
      };

      resize();
      window.addEventListener("resize", resize);
      window.addEventListener("pointermove", onMove, { passive: true });

      return () => {
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onMove);
        cancelAnimationFrame(frame);
        trail.clear();
        context.clearRect(0, 0, canvas.width, canvas.height);
      };
    });
  });

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="neon-doodle"
      className="pointer-events-none fixed inset-0 z-50 size-full"
    />
  );
}
