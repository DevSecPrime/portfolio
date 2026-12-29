"use client";

import { useRef } from "react";
import { gsap, MOTION_ALLOWED, useGSAP } from "@/lib/motion";

/**
 * The idea of the site in one drawing: a small app above the water, and the large system that carries it below.
 * The layers light up from the surface down while the visitor scrolls.
 */
export function HiddenSystem({ layers }: { layers: string[] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_ALLOWED, () => {
        gsap
          .timeline({
            defaults: { ease: "power2.out", stagger: 0.25 },
            scrollTrigger: {
              trigger: root.current,
              start: "top 70%",
              end: "bottom 75%",
              scrub: 0.5,
            },
          })
          .from("[data-layer]", { y: 40, opacity: 0.35 }, 0)
          .from("[data-light]", { scaleX: 0 }, 0.15);
      });
    },
    { scope: root },
  );

  return (
    <figure ref={root} data-accent="water">
      <div className="relative">
        <p className="absolute bottom-14 left-0 max-w-[8ch] leading-tight font-bold">
          The part you see
        </p>
        <PhoneDrawing />
      </div>
      <div className="relative bg-ink px-4 pt-14 pb-8 text-paper sm:px-6">
        <Waterline />
        <p className="font-bold">The part I build</p>
        <ul className="mt-4 grid justify-items-center gap-2">
          {layers.map((layer, index) => (
            <li
              key={layer}
              data-layer
              // Each layer is wider than the one above, like the hidden part of an iceberg.
              style={{ width: `${100 - (layers.length - 1 - index) * 8}%` }}
              className="relative bg-ink-raised py-3 text-center font-display text-lg text-water [clip-path:polygon(0.75rem_0,calc(100%-0.75rem)_0,100%_100%,0_100%)] sm:text-xl"
            >
              <span
                data-light
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 bg-water shadow-[0_0_1rem_0.35rem_rgb(56_198_244/0.45)]"
              />
              {layer}
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}

function PhoneDrawing() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 160 190"
      className="mx-auto -mb-6 block h-48 fill-paper stroke-ink stroke-3"
    >
      <circle cx="104" cy="66" r="52" className="fill-flame stroke-none" />
      <path d="M44 14L112 6L124 190H56Z" />
      <path d="M53 26L104 20L107 62L56 68Z" className="fill-ink" />
      <path
        d="M58 82L108 76M59 96L96 92M61 118L83 115L85 140L63 143ZM91 114L113 111L115 136L93 139Z"
        className="fill-none"
      />
    </svg>
  );
}

/** The surface of the water, cut like the wave edge of the section. */
function Waterline() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 40"
      preserveAspectRatio="none"
      className="absolute inset-x-0 -top-7 h-10 w-full"
    >
      <path
        d="M0 40V22C30 20 48 12 58 2C74 0 82 10 76 18C92 30 130 28 152 14C158 6 176 6 176 16C194 30 236 30 258 12C268 2 284 6 282 16C304 30 350 28 400 14V40Z"
        className="fill-ink"
      />
      <path
        d="M0 32C40 30 70 26 100 32S170 34 200 28S300 36 400 24"
        vectorEffect="non-scaling-stroke"
        className="fill-none stroke-water stroke-2"
      />
    </svg>
  );
}
