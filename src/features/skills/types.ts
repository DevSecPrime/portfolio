export interface Skill {
  name: string;
  /** Still being learned, so it is labelled and never counts as experience */
  isLearning?: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  summary: string;
  skills: Skill[];
}

/** The skills used in one project. Choosing it highlights them. */
export interface SkillFilter {
  title: string;
  skills: string[];
}
