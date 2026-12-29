"use client";

import { useRef } from "react";
import type { ServiceOffering } from "../types";
import { ServiceIcon } from "./ServiceIcons";
import { gsap, MOTION_ALLOWED, MOTION_MOUSE, SCROLL_TOGGLE, useGSAP } from "@/lib/motion";

const layoutClass: Record<ServiceOffering["layout"], string> = {
  wide: "lg:col-span-2",
  tall: "lg:col-span-1 lg:row-span-2",
  standard: "lg:col-span-1",
};

type ServiceGridProps = {
  items: readonly ServiceOffering[];
};

export function ServiceGrid({ items }: ServiceGridProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const cards = root.current?.querySelectorAll("[data-service]");
      if (!cards?.length) return;

      const mm = gsap.matchMedia();

      mm.add(MOTION_ALLOWED, () => {
        gsap.set(cards, { y: 28, opacity: 0 });
        gsap.to(cards, {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: root.current,
            start: "top 78%",
            toggleActions: SCROLL_TOGGLE,
          },
        });
      });

      mm.add(MOTION_MOUSE, () => {
        const disposers: (() => void)[] = [];
        cards.forEach((card) => {
          const enter = () => {
            gsap.to(card, { y: -4, duration: 0.35, ease: "power2.out" });
          };
          const leave = () => {
            gsap.to(card, { y: 0, duration: 0.4, ease: "power2.out" });
          };
          card.addEventListener("mouseenter", enter);
          card.addEventListener("mouseleave", leave);
          disposers.push(() => {
            card.removeEventListener("mouseenter", enter);
            card.removeEventListener("mouseleave", leave);
          });
        });
        return () => disposers.forEach((dispose) => dispose());
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 md:mt-14 md:grid-cols-2 md:gap-5 lg:grid-flow-dense lg:grid-cols-3 lg:gap-6"
    >
      {items.map((item, index) => (
        <article
          key={item.id}
          data-service
          className={`group/service relative flex min-h-full min-w-0 flex-col border-2 border-ink-line bg-linear-to-br from-ink-raised/90 to-ink p-5 transition-[border-color,box-shadow] duration-300 hover:border-accent hover:neon-box sm:p-7 md:col-span-1 ${layoutClass[item.layout]} ${item.layout === "wide" ? "md:col-span-2" : ""} ${item.layout === "tall" ? "lg:min-h-[20rem]" : ""}`}
        >
          <div className="flex items-start justify-between gap-4">
            <p className="font-mono text-sm font-bold tracking-widest text-accent tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </p>
            <ServiceIcon id={item.id} />
          </div>
          <h3 className="mt-5 font-display text-[clamp(1.35rem,1.1rem+1vw,1.75rem)] leading-tight text-paper">
            {item.title}
          </h3>
          <p className="mt-3 flex-1 text-pretty text-muted">{item.summary}</p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${item.title} capabilities`}>
            {item.capabilities.map((cap) => (
              <li
                key={cap}
                className="max-w-full border border-paper/25 px-2.5 py-1 text-xs leading-snug font-bold tracking-wide text-paper/90 uppercase transition-colors group-hover/service:border-accent/60"
              >
                {cap}
              </li>
            ))}
          </ul>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover/service:scale-x-100"
          />
        </article>
      ))}
    </div>
  );
}
