import { getProjects, ProjectList } from "@/features/projects";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Projects",
  description: "A selection of my work.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <h1>Projects</h1>
      <ProjectList projects={getProjects()} />
    </>
  );
}
