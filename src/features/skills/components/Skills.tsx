import { Section } from "@/components/ui/Section";
import type { SkillFilter, SkillGroup } from "../types";
import { SkillsExplorer } from "./SkillsExplorer";

type SkillsProps = {
  heading: { title: string; label: string; japanese: string };
  groups: SkillGroup[];
  filters: SkillFilter[];
};

export function Skills({ heading, groups, filters }: SkillsProps) {
  return (
    <Section id="skills" {...heading}>
      <SkillsExplorer groups={groups} filters={filters} />
    </Section>
  );
}
