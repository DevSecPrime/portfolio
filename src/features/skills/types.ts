export interface SkillGroup {
  title: string;
  skills: string[];
}

/** The skills used in one project, as a filter for the roadmap */
export interface SkillFilter {
  title: string;
  skills: string[];
  slug: string;
}

export type RoadmapBranch = {
  id: string;
  title: string;
  skills: readonly string[];
};

export type RoadmapLevel = {
  id: string;
  level: number;
  title: string;
  branches: readonly RoadmapBranch[];
};

export type SkillProjectUsage = Record<string, readonly string[]>;
