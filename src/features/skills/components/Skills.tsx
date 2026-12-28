import { Section } from "@/components/ui/Section";
import type { SkillFilter, SkillGroup } from "../types";
import { SkillsMap } from "./SkillsMap";

export function Skills({ groups, filters }: { groups: SkillGroup[]; filters: SkillFilter[] }) {
  return (
    <Section id="skills" title="Skills" accent="water">
      <SkillsMap groups={groups} filters={filters} />
    </Section>
  );
}
