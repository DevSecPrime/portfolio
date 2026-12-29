import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-ink-line bg-ink py-8 text-muted">
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
          <div className="relative size-16 shrink-0 overflow-hidden border-2 border-paper/20 bg-ink-raised">
            <Image
              src="/images/aryan-crossed-arms.webp"
              alt=""
              width={200}
              height={336}
              sizes="4rem"
              className="absolute top-0 left-1/2 h-[130%] w-auto max-w-none -translate-x-1/2 object-cover object-top"
            />
          </div>
          <p className="text-sm leading-relaxed sm:text-base">
            {site.fullName}, {site.jobTitle}
          </p>
        </div>
      </Container>
    </footer>
  );
}
