"use client";

import { useRef } from "react";
import { gsap, MOTION_ALLOWED, useGSAP } from "@/lib/motion";

/** A sentence whose words light up one after another as the visitor scrolls through it. */
export function LitText({ children, className }: { children: string; className?: string }) {
  const root = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_ALLOWED, () => {
        gsap.from("span", {
          opacity: 0.22,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top 85%",
            end: "bottom 55%",
            scrub: 0.3,
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <p ref={root} className={className}>
      {children.split(" ").map((word, index) => (
        <span key={index}>{word} </span>
      ))}
    </p>
  );
}
