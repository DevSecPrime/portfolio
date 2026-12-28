import Link from "next/link";
import type { Project } from "../types";

export function ProjectList({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return <p>Projects will be added soon.</p>;

  return (
    <ul>
      {projects.map((project) => (
        <li key={project.slug}>
          <Link href={`/projects/${project.slug}`}>{project.title}</Link>
          <p>{project.summary}</p>
        </li>
      ))}
    </ul>
  );
}
