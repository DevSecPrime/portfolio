"use client";

import { useRef } from "react";
import { gsap, MOTION_ALLOWED, useGSAP } from "@/lib/motion";

/** Light on the water: distance below the horizon, half width, thickness, seconds for one sway. */
const GLINTS = [
  [14, 250, 7, 5],
  [32, 225, 6, 6.5],
  [52, 236, 8, 4.5],
  [74, 180, 6, 7],
  [98, 196, 9, 5.5],
  [126, 130, 7, 6],
  [154, 146, 8, 4.8],
  [186, 80, 6, 6.8],
] as const;

const GATE =
  "M-190-338C-100-322 100-322 190-338L200-304C100-290-100-290-200-304ZM-156-244H156V-218H-156ZM-126-296H-98L-104 0H-138ZM98-296H126L138 0H104ZM-13-296H13V-244H-13Z";

/** The sun sets a little as the visitor arrives. The water only moves while it is on screen. */
export function GateScene() {
  const root = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_ALLOWED, () => {
        gsap.from("[data-sun]", {
          y: -110,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom bottom",
            scrub: 0.5,
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <svg
      ref={root}
      viewBox="-300 -350 600 500"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
      className="block h-[43svh] min-h-[18rem] w-full overflow-visible"
    >
      <clipPath id="gate-sky">
        <path d="M-2000-900H2000V0H-2000Z" />
      </clipPath>
      <g clipPath="url(#gate-sky)">
        <circle data-sun r="290" cy="-20" className="fill-vermilion" />
      </g>
      <path
        d="M-2000 0V-40L-800-52-640-96-500-60-420-78-300 0ZM2000 0V-30L820-60 660-118 540-70 430-88 300 0Z"
        fill="#1a1026"
      />
      <path d="M-2000 0H2000V400H-2000Z" className="fill-ink" />
      {GLINTS.map(([y, half, height, sway]) => (
        <rect
          key={y}
          x={-half}
          y={y}
          width={half * 2}
          height={height}
          rx={height / 2}
          className="water-line fill-vermilion"
          fillOpacity={1 - y / 260}
          style={{ "--sway": `${sway}s` }}
        />
      ))}
      <path d={GATE} className="fill-ink" />
      <path d={GATE} transform="scale(1 -.55)" className="fill-ink" />
      <path d="M-152 0H-90M90 0H152" className="stroke-vermilion" strokeWidth="4" />
    </svg>
  );
}
