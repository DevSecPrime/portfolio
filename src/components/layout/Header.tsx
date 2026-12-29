import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { site } from "@/content/site";
import { MainNav } from "./MainNav";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink-line bg-ink text-paper">
      <Container className="flex h-16 items-center justify-between gap-3 sm:gap-6">
        <Link
          href="/"
          className="min-w-0 shrink font-display text-base tracking-wide sm:text-lg"
          aria-label={`${site.name}, home`}
        >
          <span lang="ja" className="block truncate">
            {site.brandName}
          </span>
        </Link>
        <MainNav />
        <MobileMenu />
      </Container>
      <ScrollProgress />
    </header>
  );
}
