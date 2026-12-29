import type { SkillFilter, SkillProjectUsage } from "./types";

export function projectUsageFromFilters(filters: SkillFilter[]): SkillProjectUsage {
  const usage: Record<string, string[]> = {};
  for (const { slug, skills } of filters) {
    for (const skill of skills) {
      (usage[skill] ??= []).push(slug);
    }
  }
  const frozen: SkillProjectUsage = {};
  for (const [skill, slugs] of Object.entries(usage)) {
    frozen[skill] = [...new Set(slugs)];
  }
  return frozen;
}

export const projectLabels: Record<string, string> = {
  drive2deliver: "Drive2Deliver",
  simo: "SIMO",
};
