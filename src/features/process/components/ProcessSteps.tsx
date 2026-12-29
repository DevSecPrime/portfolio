"use client";

import { useRef, useState } from "react";
import { Enso } from "@/components/art/Enso";
import { gsap, MOTION_ALLOWED, ScrollTrigger, useGSAP } from "@/lib/motion";
import type { ProcessStep } from "../types";

const NUMERALS = ["一", "二", "三", "四", "五", "六", "七", "八"];

/**
 * The steps from idea to running system. On large screens a brush circle stays beside them and is painted one
 * step at a time. It closes with the last step. Everywhere else it is a plain numbered list.
 */
export function ProcessSteps({ steps }: { steps: ProcessStep[] }) {
  const root = useRef<HTMLDivElement>(null);
  const circle = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState<number | null>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(`${MOTION_ALLOWED} and (min-width: 1024px)`, () => {
        const items = gsap.utils.toArray<HTMLElement>("li", root.current);
        setCurrent(0);

        items.forEach((item, index) => {
          ScrollTrigger.create({
            trigger: item,
            start: "top 58%",
            end: "bottom 58%",
            onToggle: ({ isActive }) => {
              if (isActive) setCurrent(index);
            },
          });
        });
        gsap.fromTo(
          circle.current,
          { "--drawn": 0.04 },
          {
            "--drawn": 1,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top 58%",
              end: "bottom 62%",
              scrub: 0.4,
            },
          },
        );
        return () => setCurrent(null);
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="mt-14 grid gap-16 lg:mt-20 lg:grid-cols-2">
      <div aria-hidden="true" className="hidden lg:block">
        <div
          ref={circle}
          className="sticky top-[calc(50vh-13rem)] grid size-[min(30rem,36vw)] place-items-center"
        >
          <Enso className="absolute inset-0 text-paper" />
          <span
            key={current}
            className="enter-letter font-japanese text-[min(11rem,14vw)] leading-none text-vermilion"
          >
            {NUMERALS[current ?? steps.length - 1]}
          </span>
        </div>
      </div>
      <ol>
        {steps.map(({ title, text }, index) => (
          <li
            key={title}
            className={`grid grid-cols-[2.75rem_1fr] border-t border-ink-line py-7 transition-colors duration-500 lg:min-h-[42vh] lg:grid-cols-[4rem_1fr] lg:border-0 lg:py-0 ${current === null || current === index ? "" : "text-paper/60"}`}
          >
            <span className="pt-1 text-lg text-vermilion lg:pt-3 lg:text-xl">{index + 1}</span>
            <div>
              <h3 className="font-display text-[clamp(1.625rem,1.1rem+2.1vw,3.25rem)] leading-[1.1]">
                {title}
              </h3>
              <p className="mt-3 max-w-[38ch] text-lg leading-relaxed lg:mt-5 lg:text-xl">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
