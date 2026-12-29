"use client";

import Link from "next/link";
import { useRef } from "react";
import { navHref, navigation } from "@/content/site";

const buttonStyle = "inline-flex min-h-11 items-center px-3 font-bold";

/** Full-screen menu for phones. The browser's own dialog keeps focus inside and closes on Escape. */
export function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <div className="-mr-3 md:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        className={buttonStyle}
        onClick={() => dialog.current?.showModal()}
      >
        Menu
      </button>
      <dialog
        ref={dialog}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-ink p-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] text-paper"
      >
        <div className="flex justify-end">
          <button type="button" className={buttonStyle} onClick={close}>
            Close
          </button>
        </div>
        <nav aria-label="Main">
          <ul className="mt-6 grid gap-2">
            {navigation.map((item) => {
              const key = "href" in item ? item.href : item.sectionId;
              return (
                <li key={key}>
                  <Link
                    href={navHref(item)}
                    onClick={close}
                    className="flex min-h-16 items-center border-b border-ink-line font-display text-3xl"
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </dialog>
    </div>
  );
}
