import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";
import type { LearningGroup } from "../types";
import { Mountain } from "./Mountain";

const STATIONS = ["一合目", "二合目", "三合目", "四合目"];
/** Each stop on the trail starts higher than the one before. */
const HEIGHTS = ["lg:mt-[21rem]", "lg:mt-[14rem]", "lg:mt-[7rem]", "lg:mt-0"];

type LearningProps = {
  heading: { title: string; label: string; japanese: string };
  groups: LearningGroup[];
};

/** Goals as stops on a mountain trail, kept apart from the skills used at work. */
export function Learning({ heading, groups }: LearningProps) {
  return (
    <Section id="learning" {...heading} className="bg-linear-to-b from-ink to-navy">
      <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-muted">
        Goals, not claims. Mountain trails in Japan are counted in stations, and this is the trail
        I’m on.
      </p>
      <div className="relative mt-14 lg:-mt-24">
        <Mountain />
        <Reveal stagger className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {groups.map(({ title, topics }, index) => (
            <div key={title} className={`relative ${HEIGHTS[index]}`}>
              {index < groups.length - 1 ? (
                // The trail to the next stop, which is one column and one gap further, and 7rem higher.
                <svg
                  viewBox="0 0 1 1"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute top-[calc(0.625rem-7rem)] left-2.5 hidden h-28 w-[calc(100%+2rem)] stroke-vermilion lg:block"
                >
                  <path d="M0 1 1 0" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                </svg>
              ) : null}
              <span
                aria-hidden="true"
                className="relative block size-5 rounded-full border-4 border-navy bg-vermilion ring-2 ring-vermilion"
              />
              <p className="mt-5 text-muted">
                <span lang="ja" className="font-japanese">
                  {STATIONS[index]}
                </span>{" "}
                Station {index + 1}
              </p>
              <h3 className="mt-1.5 font-display text-heading">{title}</h3>
              <ul className="mt-4 space-y-1.5 text-lg text-paper/85">
                {topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
