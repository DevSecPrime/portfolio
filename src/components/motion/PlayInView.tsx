"use client";

import { useEffect, useRef, type ReactNode } from "react";

type PlayInViewProps = { children: ReactNode; className?: string };

/** Lets the looping CSS animations inside it run only while it is on screen, so they cost nothing elsewhere. */
export function PlayInView({ children, className }: PlayInViewProps) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      element.dataset.playing = String(entry?.isIntersecting ?? false);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
