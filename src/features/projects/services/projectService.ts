import { projects } from "@/content/projects";
import type { Project } from "../types";

// The only place that knows where projects are stored. Change it here to move to a CMS or database.
export function getProjects(): Project[] {
  return projects;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
