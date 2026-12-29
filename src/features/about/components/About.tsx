import { EnergyLine } from "@/components/motion/EnergyLine";
import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";
import type { AboutContent } from "../types";
import { HiddenSystem } from "./HiddenSystem";
import { InkedText } from "./InkedText";
import { WaveEdge } from "./WaveEdge";

export function About({ content }: { content: AboutContent }) {
  const [opening, ...paragraphs] = content.paragraphs;

  return (
    <div className="relative z-10 bg-paper text-ink">
      <WaveEdge position="top" />
      <EnergyLineOnPaper />
      <Section id="about" title="About me" accent="water-deep" mark="水">
        <div className="mt-10 grid gap-14 md:mt-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            {opening ? (
              <InkedText
                text={opening}
                className="text-[clamp(1.375rem,1rem+1.5vw,2.125rem)] leading-snug font-bold"
              />
            ) : null}
            <Reveal className="mt-8 space-y-6">
              {paragraphs.map((paragraph) => (
                <p key={paragraph} className="max-w-[54ch] text-lg leading-relaxed lg:text-xl">
                  {paragraph}
                </p>
              ))}
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <HiddenSystem layers={content.systemLayers} />
          </div>
        </div>
        <Reveal className="mt-14 lg:mt-20">
          <dl className="grid border-y-2 border-ink sm:grid-cols-3 sm:divide-x-2 sm:divide-ink">
            {content.facts.map(({ label, value }) => (
              <div
                key={label}
                className="border-ink py-5 not-first:border-t-2 sm:px-6 sm:not-first:border-t-0 sm:first:pl-0"
              >
                <dt className="text-muted-on-paper">{label}</dt>
                <dd className="mt-1 text-xl font-bold lg:text-2xl">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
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
