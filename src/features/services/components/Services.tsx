import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowIcon } from "@/components/ui/icons";
import { Section } from "@/components/ui/Section";
import type { Service } from "../types";
import { Noren } from "./Noren";

type ServicesProps = {
  heading: { title: string; label: string; japanese: string };
  services: Service[];
};

/** A street of small shops: one door curtain for each service. Each leads to its own page. */
export function Services({ heading, services }: ServicesProps) {
  return (
    <Section id="services" {...heading} className="bg-ink-raised">
      <Reveal
        stagger
        className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-y-20"
      >
        {services.map(({ slug, title, sign, summary, tools }) => (
          <article key={slug} className="group relative flex flex-col">
            <Noren sign={sign} className="h-44 lg:h-52" />
            <h3 className="mt-6 font-display text-heading">{title}</h3>
            <p className="mt-3 text-lg leading-relaxed text-paper/85">{summary}</p>
            <p className="mt-3 text-muted">{tools.slice(0, 3).join(", ")}</p>
            <Link
              href={`/services/${slug}`}
              // The link covers the whole card, so the curtain can be clicked too.
              className="mt-auto inline-flex min-h-11 items-center gap-3 self-start pt-4 font-bold group-hover:text-vermilion after:absolute after:inset-0"
            >
              <span>
                Learn more<span className="sr-only"> about {title}</span>
              </span>
              <ArrowIcon className="size-5 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </article>
        ))}
      </Reveal>
    </Section>
  );
}
