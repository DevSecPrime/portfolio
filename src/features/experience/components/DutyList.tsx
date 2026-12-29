"use client";

import { useRef } from "react";
import { gsap, MOTION_ALLOWED, SCROLL_TOGGLE, useGSAP } from "@/lib/motion";
import type { Experience } from "../types";

/** The kinds of work in one job, as large rows. Each row catches fire when it reaches the reading area. */
export function DutyList({ duties }: { duties: Experience["duties"] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_ALLOWED, () => {
        gsap.utils.toArray<HTMLElement>("[data-duty]").forEach((row) => {
          gsap
            .timeline({
              defaults: { duration: 0.7, ease: "power3.out" },
              scrollTrigger: { trigger: row, start: "top 78%", toggleActions: SCROLL_TOGGLE },
            })
            .from(row.querySelector("[data-heat]"), { scaleX: 0, opacity: 0 })
            .from(row.querySelector("h4"), { x: -28, color: "#aaa69b" }, 0)
            .from(row.querySelectorAll("li"), { x: -14, opacity: 0.3, stagger: 0.08 }, 0.1);
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="space-y-3">
      {duties.map(({ title, items }) => (
        <div key={title} data-duty className="relative px-5 py-6 md:px-8 md:py-8">
          <span
            data-heat
            aria-hidden="true"
            className="absolute inset-0 origin-left bg-linear-to-r from-flame/30 via-flame/8 to-transparent [clip-path:polygon(0_0,100%_0,calc(100%-3rem)_100%,0_100%)]"
          />
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-flame neon-box" />
          <div className="relative">
            <h4 className="font-display text-xl leading-tight md:text-3xl">{title}</h4>
            <ul className="mt-4 space-y-2 text-lg text-paper/90">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
