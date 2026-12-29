"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { homeSectionIds, navHref, navigation } from "@/content/site";
import { getSectionAtMiddle } from "@/lib/sectionInView";

/** The last menu section that has reached the middle of the screen, or null above the first one. */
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

export function MainNav() {
  const pathname = usePathname();
  const current = useCurrentSection(pathname);

  return (
    <nav aria-label="Main" className="hidden min-w-0 md:block">
      <ul className="flex flex-wrap justify-end gap-0.5 lg:gap-2">
        {navigation.map((item) => {
          const key = "href" in item ? item.href : item.sectionId;
          const isCurrent = "href" in item ? pathname === item.href : current === item.sectionId;

          return (
            <li key={key}>
              <Link
                href={navHref(item)}
                aria-current={isCurrent ? "location" : undefined}
                className="relative inline-flex min-h-11 items-center px-2 text-sm text-muted transition-colors after:absolute after:inset-x-2 after:bottom-1 after:h-[3px] after:origin-left after:scale-x-0 after:bg-flame after:transition-transform after:duration-300 hover:text-paper aria-[current]:text-paper aria-[current]:after:scale-x-100 lg:px-3 lg:text-base"
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
