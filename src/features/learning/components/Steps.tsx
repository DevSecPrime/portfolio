"use client";

import { useRef, type CSSProperties } from "react";
import { gsap, MOTION_ALLOWED, SCROLL_TOGGLE, useGSAP } from "@/lib/motion";
import type { LearningGroup } from "../types";

/** What comes next, as a climb: every group is one step higher, with the sun above the last one. */
export function Steps({ groups }: { groups: LearningGroup[] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_ALLOWED, () => {
        gsap
          .timeline({
            defaults: { duration: 0.8, ease: "power3.out", stagger: 0.12 },
            scrollTrigger: {
              trigger: root.current,
              start: "top 75%",
              toggleActions: SCROLL_TOGGLE,
            },
          })
          .from("[data-step]", { clipPath: "inset(100% 0 0 0)" }, 0)
          .from("[data-sun]", { yPercent: 60, duration: 1.2 }, 0);
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative mt-12 lg:-mt-24">
      <div
        data-sun
        aria-hidden="true"
        className="absolute top-0 right-[4%] hidden aspect-square w-[17rem] -translate-y-1/3 rounded-full bg-flame lg:block"
      />
      <ol className="relative grid gap-3 lg:grid-cols-4 lg:items-end lg:gap-0">
        {groups.map(({ title, topics }, index) => (
          <li
            key={title}
            data-step
            style={{ "--step": index } as CSSProperties}
            className="ml-[calc(var(--step)*0.75rem)] border-t-4 border-flame bg-linear-to-b from-[#3a2320] to-ink px-5 pt-5 pb-8 lg:ml-0 lg:min-h-[calc(17rem+var(--step)*4.5rem)] lg:border-l-2"
          >
            <h3 className="font-display text-xl leading-tight xl:text-2xl">{title}</h3>
            <ul className="mt-4 space-y-2 text-lg text-paper/90">
              {topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
