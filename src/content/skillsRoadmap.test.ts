import { expect, it } from "vitest";
import { projects } from "./projects";
import { allRoadmapSkillNames, skillsRoadmapLevels } from "./skillsRoadmap";

it("includes every listed roadmap skill once", () => {
  const names = allRoadmapSkillNames();
  expect(new Set(names).size).toBe(names.length);
  expect(skillsRoadmapLevels).toHaveLength(8);
});

it("only ties project badges to skills declared on each project", () => {
  const known = new Set(allRoadmapSkillNames());
  for (const { skills } of projects) {
    expect(skills.every((skill) => known.has(skill))).toBe(true);
  }
});
