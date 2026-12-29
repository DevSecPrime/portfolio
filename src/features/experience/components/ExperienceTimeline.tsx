import type { ReactNode } from "react";
import { EnergyLine } from "@/components/motion/EnergyLine";
import { Section } from "@/components/ui/Section";
import type { Education, Experience } from "../types";
import { DutyList } from "./DutyList";
import { FlameNode } from "./FlameNode";

type ExperienceTimelineProps = {
  experience: Experience[];
  education: Education[];
};

export function ExperienceTimeline({ experience, education }: ExperienceTimelineProps) {
  return (
    <Section
      id="experience"
      title="Experience"
      accent="flame"
      mark="炎"
      className="bg-[radial-gradient(50%_40%_at_100%_45%,rgb(255_107_53/0.12),transparent)]"
    >
      <div className="relative mt-12 md:mt-16">
        <span aria-hidden="true" className="absolute inset-y-0 left-[14px] w-[3px] bg-ink-line" />
        <EnergyLine className="left-[14px] neon-box" />
        <ol className="space-y-16 md:space-y-24">
          {experience.map(({ company, role, period, location, duties }) => (
            <TimelineEntry
              key={`${company}-${period}`}
              title={role}
              place={company}
              period={period}
              location={location}
            >
              <DutyList duties={duties} />
            </TimelineEntry>
          ))}
          {education.map(({ degree, school, period, location, result }) => (
            <TimelineEntry
              key={degree}
              title={degree}
              place={school}
              period={period}
              location={location}
            >
              <p className="font-display text-3xl text-flame neon-text md:text-5xl lg:pt-6">
                {result}
              </p>
            </TimelineEntry>
          ))}
        </ol>
      </div>
    </Section>
  );
}

type TimelineEntryProps = {
  title: string;
  /** The company or school */
  place: string;
  period: string;
  location: string;
  children: ReactNode;
};

/** On large screens the job title stays in view while its duties scroll past. */
function TimelineEntry({ title, place, period, location, children }: TimelineEntryProps) {
  return (
    <li className="relative grid gap-8 pl-12 md:pl-20 lg:grid-cols-12 lg:gap-10">
      <FlameNode />
      <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
        <p className="text-lg font-bold text-accent">{period}</p>
        <h3 className="mt-2 font-display text-3xl leading-tight md:text-4xl xl:text-5xl">
          {title}
        </h3>
        <p className="mt-4 text-xl font-bold">{place}</p>
        <p className="mt-1 text-muted">{location}</p>
      </div>
      <div className="lg:col-span-7">{children}</div>
    </li>
  );
}
