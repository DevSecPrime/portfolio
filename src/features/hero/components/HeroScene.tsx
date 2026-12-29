"use client";

import { useRef, useState, type ReactNode } from "react";
import { gsap, MOTION_ALLOWED, MOTION_DESKTOP, useGSAP } from "@/lib/motion";
import { HeroWord } from "./HeroWord";
import { ScriptToggle } from "./ScriptToggle";

type HeroSceneProps = {
  backdrop: ReactNode;
  sun: ReactNode;
  word: { english: string; japanese: string };
  figure: ReactNode;
};

/** Gives the layers of the opening depth: they part when the page scrolls, and follow the mouse a little. */
export function HeroScene({ backdrop, sun, word, figure }: HeroSceneProps) {
  const [isJapanese, setIsJapanese] = useState(false);
  const [hasChanged, setHasChanged] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const sunLayer = useRef<HTMLDivElement>(null);
  const wordLayer = useRef<HTMLDivElement>(null);
  const figureLayer = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(MOTION_ALLOWED, () => {
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          })
          .to(sunLayer.current, { yPercent: 26 }, 0)
          .to(wordLayer.current, { yPercent: -14 }, 0)
          .to(figureLayer.current, { yPercent: 8 }, 0);
      });

      media.add(`${MOTION_DESKTOP} and (hover: hover)`, () => {
        const section = root.current!;
        const layers = [
          {
            move: gsap.quickTo(sunLayer.current, "x", { duration: 1.1, ease: "power3" }),
            depth: 14,
          },
          {
            move: gsap.quickTo(wordLayer.current, "x", { duration: 0.9, ease: "power3" }),
            depth: 26,
          },
          {
            move: gsap.quickTo(figureLayer.current, "x", { duration: 0.8, ease: "power3" }),
            depth: -10,
          },
        ];
        const onMove = (event: PointerEvent) => {
          const offset = event.clientX / window.innerWidth - 0.5;
          layers.forEach(({ move, depth }) => void move(offset * depth * 2));
        };
        const parent = section.parentElement!;
        parent.addEventListener("pointermove", onMove, { passive: true });
        return () => parent.removeEventListener("pointermove", onMove);
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="absolute inset-0">
      {backdrop}
      <div ref={sunLayer} className="absolute inset-0">
        {sun}
      </div>
      <div ref={wordLayer} className="absolute inset-0">
        <HeroWord
          word={isJapanese ? word.japanese : word.english}
          isJapanese={isJapanese}
          delay={hasChanged ? 0 : 0.55}
        />
      </div>
      <div ref={figureLayer} className="pointer-events-none absolute inset-0">
        {figure}
      </div>
      <ScriptToggle
        isJapanese={isJapanese}
        onToggle={() => {
          setHasChanged(true);
          setIsJapanese(!isJapanese);
        }}
      />
    </div>
  );
}
