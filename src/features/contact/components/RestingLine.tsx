"use client";

import { useRef } from "react";
import { gsap, MOTION_ALLOWED, SCROLL_TOGGLE, useGSAP } from "@/lib/motion";

/** The energy line ends its journey here, as the underline of the email address. */
export function RestingLine() {
  const line = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_ALLOWED, () => {
      gsap.fromTo(
        line.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: line.current,
            start: "top 85%",
            toggleActions: SCROLL_TOGGLE,
          },
        },
      );
    });
  });

  return <span ref={line} aria-hidden="true" className="mt-2 block h-1 origin-left bg-accent" />;
}
