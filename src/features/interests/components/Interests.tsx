import { Section } from "@/components/ui/Section";
import type { Interest } from "../types";
import { PanelScene } from "./PanelScene";

type InterestsProps = {
  heading: { title: string; label: string; japanese: string };
  interests: Interest[];
};

/** A folding screen (byobu): one painted landscape across five panels, with one interest on each. */
export function Interests({ heading, interests }: InterestsProps) {
  return (
    <Section id="interests" {...heading} className="bg-navy">
      <ul className="mt-14 grid grid-cols-2 gap-1.5 md:flex md:h-[min(38rem,78vh)] lg:mt-20">
        {interests.map(({ name, scene }, index) => (
          <li
            key={name}
            className="group relative aspect-1/2 overflow-hidden bg-paper text-ink transition-[flex-grow] duration-700 ease-out-soft last:col-span-2 last:aspect-square md:aspect-auto md:min-w-0 md:flex-1 md:last:aspect-auto md:hover:flex-[1.7]"
          >
            <PanelScene scene={scene} />
            {/* Every second panel stands at the other angle, so it catches less light. */}
            <span
              aria-hidden="true"
              className={`absolute inset-0 transition-opacity duration-700 group-hover:opacity-0 ${index % 2 === 0 ? "bg-linear-to-r from-ink/22 to-transparent" : "bg-linear-to-l from-ink/22 to-transparent"}`}
            />
            <h3 className="absolute top-4 left-4 max-w-[8ch] font-display text-2xl leading-tight md:text-lg lg:top-6 lg:left-6 lg:text-2xl xl:text-[1.75rem]">
              {name}
            </h3>
          </li>
        ))}
      </ul>
    </Section>
  );
}
