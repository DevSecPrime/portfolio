import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";
import type { AboutContent } from "../types";
import { LitText } from "./LitText";

type AboutProps = {
  heading: { title: string; label: string; japanese: string };
  content: AboutContent;
};

export function About({ heading, content }: AboutProps) {
  const { proverb, statement, approach, facts } = content;

  return (
    <Section id="about" {...heading}>
      <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <figure className="relative mx-auto max-w-[30rem] pt-[14%] lg:mx-0">
            <div className="relative aspect-square rounded-t-full bg-indigo">
              <div className="absolute inset-0 overflow-hidden rounded-t-full">
                <div className="absolute inset-0 pattern-waves opacity-20" />
                <div className="absolute top-[10%] left-1/2 size-[74%] -translate-x-1/2 rounded-full bg-vermilion" />
              </div>
              {/* Taller than its frame, so the head breaks out of the top. */}
              <Image
                src="/images/aryan-portrait.webp"
                alt=""
                width={900}
                height={1006}
                sizes="(min-width: 1024px) 30rem, 90vw"
                className="absolute inset-x-0 bottom-0 w-full"
              />
            </div>
            <figcaption className="mt-6 grid grid-cols-[auto_1fr] grid-rows-[auto_1fr] gap-x-5">
              <span
                lang="ja"
                className="row-span-2 font-japanese text-2xl leading-none text-vermilion text-vertical"
              >
                {proverb.japanese}
              </span>
              <span className="font-bold">{proverb.reading}</span>
              <span className="mt-2 leading-relaxed text-muted">{proverb.meaning}</span>
            </figcaption>
          </figure>
        </Reveal>

        <div className="lg:col-span-7 lg:pl-8 xl:pl-16">
          <LitText className="font-display text-[clamp(1.625rem,1.1rem+1.9vw,2.75rem)] leading-[1.28]">
            {statement}
          </LitText>

          <Reveal stagger className="mt-14 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:mt-20">
            {approach.map(({ title, text }) => (
              <div key={title}>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-2.5 leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </Reveal>

          <dl className="mt-14 grid gap-x-10 border-t border-ink-line sm:grid-cols-3 lg:mt-20">
            {facts.map(({ label, value }) => (
              <div key={label} className="pt-5">
                <dt className="text-muted">{label}</dt>
                <dd className="mt-1 font-bold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
