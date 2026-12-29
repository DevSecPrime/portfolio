import type { SkillGroup } from "@/features/skills";
import { skillsRoadmapLevels } from "./skillsRoadmap";

/** Flat groups derived from the roadmap (content tests and project cross-checks). */
export const skillGroups: SkillGroup[] = skillsRoadmapLevels.map(({ title, branches }) => ({
  title,
  skills: [...branches.flatMap(({ skills }) => skills)],
}));

export { allRoadmapSkillNames, skillsRoadmapIntro, skillsRoadmapLevels } from "./skillsRoadmap";
