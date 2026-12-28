import type { ReactNode } from "react";
import { EnergyLine } from "@/components/motion/EnergyLine";
import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";
import type { Education, Experience } from "../types";
import { FlameNode } from "./FlameNode";

type ExperienceTimelineProps = {
  experience: Experience[];
  education: Education[];
};

export function ExperienceTimeline({ experience, education }: ExperienceTimelineProps) {
  return (
    <Section id="experience" title="Experience" accent="flame" mark="炎">
      <div className="relative mt-12 md:mt-16">
        <span aria-hidden="true" className="absolute inset-y-0 left-[14px] w-[3px] bg-ink-line" />
        <EnergyLine className="left-[14px]" />
        <ol className="space-y-16 md:space-y-24">
          {experience.map(({ company, role, period, location, duties }) => (
            <TimelineEntry
              key={`${company}-${period}`}
              title={`${role}, ${company}`}
              period={period}
              location={location}
            >
              <Reveal stagger className="mt-8 grid gap-x-12 gap-y-10 md:grid-cols-2">
                {duties.map((duty) => (
                  <div key={duty.title} className="border-t-2 border-ink-line pt-4">
                    <h4 className="text-lg font-bold">{duty.title}</h4>
                    <ul className="mt-3 space-y-2 text-paper/85">
                      {duty.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </Reveal>
            </TimelineEntry>
          ))}
          {education.map(({ degree, school, period, location, result }) => (
            <TimelineEntry key={degree} title={degree} period={period} location={location}>
              <p className="mt-4 text-lg">{school}</p>
              <p className="mt-1 text-muted">{result}</p>
            </TimelineEntry>
          ))}
        </ol>
      </div>
    </Section>
  );
}

type TimelineEntryProps = {
  title: string;
  period: string;
  location: string;
  children: ReactNode;
};

function TimelineEntry({ title, period, location, children }: TimelineEntryProps) {
  return (
    <li className="relative pl-14 md:pl-24">
      <FlameNode />
      <p className="font-bold text-accent">
        {period}
        <span className="font-normal text-muted">, {location}</span>
      </p>
      <h3 className="mt-2 font-display text-2xl leading-tight md:text-4xl">{title}</h3>
      {children}
    </li>
  );
}
