"use client";

import { useRef } from "react";
import { gsap, MOTION_ALLOWED, useGSAP } from "@/lib/motion";

/** A paragraph whose words turn from pale to full ink, one by one, while the visitor scrolls. */
export function InkedText({ text, className }: { text: string; className?: string }) {
  const root = useRef<HTMLParagraphElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_ALLOWED, () => {
      gsap.from(root.current!.children, {
        opacity: 0.25,
        ease: "none",
        stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: "top 85%", end: "bottom 60%", scrub: 0.3 },
      });
    });
  });

  return (
    <p ref={root} className={className}>
      {text.split(" ").map((word, index) => (
        <span key={index}>{word} </span>
      ))}
    </p>
  );
}
