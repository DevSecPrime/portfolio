import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";
import type { LearningGroup } from "../types";

export function Learning({ groups }: { groups: LearningGroup[] }) {
  return (
    <Section id="learning" title="Still learning" accent="flame" className="bg-ink-raised">
      <p className="mt-5 max-w-[55ch] text-lg text-muted">
        These are things I’m studying or curious about. They are not professional experience yet.
      </p>
      <Reveal stagger className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {groups.map(({ title, topics }) => (
          <div key={title} className="border-t-4 border-accent pt-5">
            <h3 className="text-xl font-bold">{title}</h3>
            <ul className="mt-4 space-y-2 text-lg text-paper/85">
              {topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>
    </Section>
  );
}
