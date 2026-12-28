import Image from "next/image";
import { EnergyLine } from "@/components/motion/EnergyLine";
import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";
import type { AboutContent } from "../types";
import { WaveEdge } from "./WaveEdge";

export function About({ content, name }: { content: AboutContent; name: string }) {
  return (
    <div className="relative z-10 bg-paper text-ink">
      <WaveEdge position="top" />
      <EnergyLineOnPaper />
      <Section id="about" title="About me" accent="water-deep" mark="水">
        <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <Image
              src="/images/aryan-river.webp"
              alt={`Anime-style drawing of ${name} standing beside a mountain river`}
              width={1200}
              height={1472}
              sizes="(min-width: 1024px) 28rem, (min-width: 640px) 36rem, 100vw"
              className="aspect-[5/6] w-full max-w-[36rem] border-2 border-ink object-cover object-top"
            />
          </Reveal>
          <Reveal stagger className="space-y-6 self-center lg:col-span-7">
            {content.paragraphs.map((paragraph) => (
              <p key={paragraph} className="max-w-[60ch] text-lg leading-relaxed lg:text-xl">
                {paragraph}
              </p>
            ))}
            <dl className="grid gap-x-8 gap-y-4 border-t-2 border-ink pt-6 sm:grid-cols-3">
              {content.facts.map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-muted-on-paper">{label}</dt>
                  <dd className="font-bold">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Section>
      <WaveEdge position="bottom" />
    </div>
  );
}

function EnergyLineOnPaper() {
  return (
    <div data-accent="water-deep" className="absolute inset-0">
      <EnergyLine className="left-1.5 lg:left-6" />
    </div>
  );
}
