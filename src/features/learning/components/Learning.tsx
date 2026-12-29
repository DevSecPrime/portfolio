import { Section } from "@/components/ui/Section";
import type { LearningGroup } from "../types";
import { Steps } from "./Steps";

export function Learning({ groups }: { groups: LearningGroup[] }) {
  return (
    <Section
      id="learning"
      title="Still learning"
      accent="flame"
      className="bg-ink-raised pb-0! lg:pt-28!"
    >
      <p className="mt-5 max-w-[42ch] text-lg text-muted">
        These are things I’m studying or curious about. They are not professional experience yet.
      </p>
      <Steps groups={groups} />
    </Section>
  );
}
