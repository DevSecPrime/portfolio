"use client";

import Link from "next/link";
import { useRef } from "react";
import { navigation, sectionHeadings } from "@/content/site";

/** Full-screen menu for small screens. The browser's own dialog keeps focus inside and closes on Escape. */
export function MobileMenu({ className }: { className: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <div className="justify-self-end lg:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        className={`${className} px-5 font-bold`}
        onClick={() => dialog.current?.showModal()}
      >
        Menu
      </button>
      <dialog
        ref={dialog}
        aria-label="Menu"
        className="pointer-events-auto m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-ink px-6 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] text-paper"
      >
        <div className="flex justify-end">
          <button
            type="button"
            className="inline-flex min-h-12 items-center rounded-full bg-paper px-5 font-bold text-ink"
            onClick={close}
          >
            Close
          </button>
        </div>
        <nav aria-label="Main">
          <ul className="mt-6">
            {navigation.map(({ label, sectionId }) => (
              <li key={sectionId}>
                <Link
                  href={`/#${sectionId}`}
                  onClick={close}
                  className="flex min-h-[4.25rem] items-center justify-between border-b border-ink-line font-display text-4xl"
                >
                  {label}
                  <span lang="ja" aria-hidden="true" className="font-japanese text-lg text-muted">
                    {sectionHeadings[sectionId].japanese}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </div>
  );
}
