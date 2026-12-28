import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug, getProjects, ProjectDetail } from "@/features/projects";
import { createPageMetadata } from "@/lib/metadata";

// Every project page is built in advance. Any other address shows the not-found page.
export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = getProjectBySlug((await params).slug);
  if (!project) return {};

  return createPageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const project = getProjectBySlug((await params).slug);
  if (!project) notFound();

  const otherProjects = getProjects().filter(({ slug }) => slug !== project.slug);

  return <ProjectDetail project={project} otherProjects={otherProjects} />;
}
