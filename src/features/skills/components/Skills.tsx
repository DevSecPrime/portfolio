import { Section } from "@/components/ui/Section";
import type { SkillFilter, SkillGroup } from "../types";
import { SkillsMap } from "./SkillsMap";

export function Skills({ groups, filters }: { groups: SkillGroup[]; filters: SkillFilter[] }) {
  return (
    <Section
      id="skills"
      title="Skills"
      accent="water"
      className="bg-[radial-gradient(60%_50%_at_0%_30%,rgb(56_198_244/0.1),transparent)]"
    >
      <SkillsMap groups={groups} filters={filters} />
    </Section>
  );
}
