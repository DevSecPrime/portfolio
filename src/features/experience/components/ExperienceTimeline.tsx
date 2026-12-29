import type { ReactNode } from "react";
import { Section } from "@/components/ui/Section";
import type { Education, Experience } from "../types";
import { TimelineLine } from "./TimelineLine";

type ExperienceTimelineProps = {
  heading: { title: string; label: string; japanese: string };
  experience: Experience[];
  education: Education[];
};

/** Printed on paper, unlike the rest of the page: work first, then the degree. */
export function ExperienceTimeline({ heading, experience, education }: ExperienceTimelineProps) {
  return (
    <Section id="experience" {...heading} className="bg-paper paper-grain text-ink">
      <TimelineLine>
        {experience.map(({ company, role, period, location, duties }) => (
          <Entry key={company} period={period} location={location} title={company} subtitle={role}>
            <div className="mt-9 grid gap-x-12 gap-y-9 md:grid-cols-2">
              {duties.map(({ title, items }) => (
                <div key={title} className="border-t border-ink/25 pt-4">
                  <h4 className="text-xl font-bold">{title}</h4>
                  <ul className="mt-3 space-y-2.5 leading-relaxed text-muted-on-paper">
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Entry>
        ))}
        {education.map(({ degree, school, period, location, result }) => (
          <Entry key={degree} period={period} location={location} title={degree} subtitle={school}>
            <p className="mt-4 text-lg font-bold">{result}</p>
          </Entry>
        ))}
      </TimelineLine>
    </Section>
  );
}

type EntryProps = {
  period: string;
  location: string;
  title: string;
  subtitle: string;
  children: ReactNode;
};

function Entry({ period, location, title, subtitle, children }: EntryProps) {
  return (
    <li className="relative grid gap-5 pl-10 lg:grid-cols-[15rem_1fr] lg:gap-16 lg:pl-0">
      <span
        aria-hidden="true"
        data-node
        className="absolute top-1.5 left-0 size-5 rounded-full bg-vermilion lg:left-[16.375rem]"
      />
      <div>
        <p className="text-lg font-bold">{period}</p>
        <p className="mt-1 text-muted-on-paper">{location}</p>
      </div>
      <div className="lg:pl-10">
        <h3 className="font-display text-[clamp(1.75rem,1.2rem+2.3vw,3.5rem)] leading-[1.08]">
          {title}
        </h3>
        <p className="mt-3 text-xl">{subtitle}</p>
        {children}
      </div>
    </li>
  );
}
