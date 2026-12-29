"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { homeSectionIds, navigation } from "@/content/site";
import { getSectionAtMiddle } from "@/lib/sectionInView";

/** The last menu section that has reached the middle of the screen. */
function useCurrentSection(pathname: string): string | null {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setCurrent(getSectionAtMiddle(homeSectionIds));
    const sections = homeSectionIds.flatMap((id) => {
      const section = document.getElementById(id);
      return section ? [section] : [];
    });
    const observer = new IntersectionObserver(update, { rootMargin: "-50% 0px -50% 0px" });
    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      setCurrent(null);
    };
  }, [pathname]);

  return current;
}

export function MainNav({ className }: { className: string }) {
  const pathname = usePathname();
  const current = useCurrentSection(pathname);
  const list = useRef<HTMLUListElement>(null);
  const marker = useRef<HTMLSpanElement>(null);

  // Slides the marker behind the current link.
  useLayoutEffect(() => {
    const link = list.current?.querySelector<HTMLElement>("[aria-current]");
    const element = marker.current;
    if (!element) return;
    element.style.opacity = link ? "1" : "0";
    if (!link) return;
    element.style.width = `${link.offsetWidth}px`;
    element.style.transform = `translateX(${link.offsetLeft}px)`;
  }, [current]);

  return (
    <nav aria-label="Main" className={`relative ${className}`}>
      <span
        ref={marker}
        aria-hidden="true"
        className="absolute inset-y-1 left-0 rounded-full bg-paper opacity-0 transition-[transform,width,opacity] duration-500 ease-out-soft"
      />
      <ul ref={list} className="flex px-1.5">
        {navigation.map(({ label, sectionId }) => (
          <li key={sectionId}>
            <Link
              href={`/#${sectionId}`}
              aria-current={current === sectionId ? "location" : undefined}
              className="relative inline-flex min-h-12 items-center px-2.5 text-[0.9375rem] text-paper/80 transition-colors duration-300 hover:text-paper aria-[current]:text-ink xl:px-[1.125rem]"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
