import Link from "next/link";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { navigation, site } from "@/content/site";
import { MainNav } from "./MainNav";
import { MobileMenu } from "./MobileMenu";

const pill =
  "pointer-events-auto min-h-12 items-center rounded-full border border-paper/12 bg-ink/85 backdrop-blur-md";

/** Floats over the page, so every section can fill the whole screen. */
export function Header() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 text-paper">
      <ScrollProgress />
      <div className="mx-auto grid max-w-[1440px] grid-cols-[1fr_auto] items-center gap-4 px-4 pt-[max(1rem,env(safe-area-inset-top))] sm:px-6 lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" className={`${pill} inline-flex gap-2.5 justify-self-start pr-5 pl-4`}>
          <span aria-hidden="true" className="size-3.5 rounded-full bg-vermilion" />
          <span className="font-display text-lg leading-none whitespace-nowrap">{site.name}</span>
          <span className="sr-only">, home</span>
        </Link>
        <MainNav className={`${pill} hidden lg:flex`} />
        <Link
          href={`/#${navigation.at(-1)!.sectionId}`}
          className="pointer-events-auto hidden min-h-12 items-center justify-self-end rounded-full bg-vermilion px-6 font-bold text-ink transition-colors hover:bg-paper lg:inline-flex"
        >
          Let’s talk
        </Link>
        <MobileMenu className={`${pill} inline-flex`} />
      </div>
    </header>
  );
}
