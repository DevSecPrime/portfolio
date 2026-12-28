"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation } from "@/content/site";

/** The section in the middle of the screen, or null when none of the menu's sections is there. */
function useCurrentSection(pathname: string): string | null {
  const [visible, setVisible] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          setVisible((current) => {
            if (isIntersecting) return target.id;
            return current === target.id ? null : current;
          });
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );

    for (const { sectionId } of navigation) {
      const section = document.getElementById(sectionId);
      if (section) observer.observe(section);
    }

    return () => {
      observer.disconnect();
      setVisible(null);
    };
  }, [pathname]);

  return visible;
}

export function MainNav() {
  const current = useCurrentSection(usePathname());

  return (
    <nav aria-label="Main" className="hidden md:block">
      <ul className="flex gap-1 lg:gap-3">
        {navigation.map(({ label, sectionId }) => (
          <li key={sectionId}>
            <Link
              href={`/#${sectionId}`}
              aria-current={current === sectionId ? "location" : undefined}
              className="relative inline-flex min-h-11 items-center px-3 text-muted transition-colors after:absolute after:inset-x-3 after:bottom-1 after:h-[3px] after:origin-left after:scale-x-0 after:bg-flame after:transition-transform after:duration-300 hover:text-paper aria-[current]:text-paper aria-[current]:after:scale-x-100"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
