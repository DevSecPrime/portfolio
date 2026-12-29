import { Section } from "@/components/ui/Section";
import { skillsRoadmapIntro, skillsRoadmapLevels } from "@/content/skillsRoadmap";
import type { SkillFilter } from "../types";
import { projectUsageFromFilters } from "../projectUsage";
import { SkillsRoadmap } from "./SkillsRoadmap";

export function Skills({ filters }: { filters: SkillFilter[] }) {
  const usage = projectUsageFromFilters(filters);

  return (
    <Section
      id="skills"
      title="Skills"
      accent="water"
      mark="技"
      className="bg-[radial-gradient(60%_50%_at_0%_30%,rgb(56_198_244/0.1),transparent)]"
    >
      <p className="mt-5 max-w-[52ch] text-lg text-pretty text-muted">{skillsRoadmapIntro}</p>
      <SkillsRoadmap levels={skillsRoadmapLevels} filters={filters} usage={usage} />
    </Section>
  );
}
