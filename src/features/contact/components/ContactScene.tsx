"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_ALLOWED, useGSAP } from "@/lib/motion";

type ContactSceneProps = {
  children: ReactNode;
};

/** Ambient depth and light motion for the contact route (CSS + minimal GSAP). */
export function ContactScene({ children }: ContactSceneProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_ALLOWED, () => {
        gsap.from("[data-contact-intro]", {
          y: 22,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          stagger: 0.08,
          clearProps: "opacity,transform",
        });
        gsap.to("[data-contact-orb]", {
          y: 18,
          duration: 5,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          stagger: { each: 1.2, from: "random" },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      className="relative min-h-[calc(100dvh-4rem)] overflow-x-clip smoke-still py-8 md:py-16 lg:py-20"
      data-accent="energy"
    >
      <AmbientLayers />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[10%] right-[-0.12em] z-0 hidden font-marks text-[clamp(6rem,18vw,17rem)] leading-none text-accent opacity-[0.05] select-none sm:block"
      >
        結
      </span>
      {children}
    </div>
  );
}

function AmbientLayers() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        data-contact-orb
        className="absolute top-[-12%] left-[5%] size-[min(20rem,85vw)] rounded-full bg-water/20 blur-[72px] sm:size-[min(32rem,70vw)] sm:bg-water/25 sm:blur-[120px]"
      />
      <div
        data-contact-orb
        className="absolute right-[-12%] bottom-[5%] size-[min(18rem,75vw)] rounded-full bg-energy/25 blur-[68px] sm:right-[-8%] sm:size-[min(28rem,60vw)] sm:bg-energy/30 sm:blur-[110px]"
      />
      <div
        data-contact-orb
        className="absolute top-[38%] left-[42%] hidden size-64 rounded-full bg-flame/15 blur-[90px] md:block"
      />
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,#000,transparent)] opacity-[0.35]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.045)_1px,transparent_1px)] bg-size-[3.5rem_3.5rem]" />
        <div className="absolute inset-0 bg-[linear-gradient(125deg,transparent_40%,rgb(166_133_255/0.08)_50%,transparent_60%)]" />
      </div>
    </div>
  );
}
