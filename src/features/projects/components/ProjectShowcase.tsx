import { Section } from "@/components/ui/Section";
import type { Project } from "../types";
import { ProjectCard } from "./ProjectCard";
import { CardStack } from "./CardStack";

type ProjectShowcaseProps = {
  heading: { title: string; label: string; japanese: string };
  projects: Project[];
};

/** Large project cards. On large screens each one slides over the one before. */
export function ProjectShowcase({ heading, projects }: ProjectShowcaseProps) {
  return (
    <Section id="projects" {...heading}>
      <CardStack>
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </CardStack>
    </Section>
  );
}
