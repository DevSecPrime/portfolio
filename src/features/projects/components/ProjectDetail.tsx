import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { ArrowIcon } from "@/components/ui/icons";
import type { Project } from "../types";
import { ProjectArt } from "./ProjectArt";
import { SystemDiagram } from "./SystemDiagram";
import { TagList } from "./TagList";

type ProjectDetailProps = {
  project: Project;
  otherProjects: Project[];
};

export function ProjectDetail({ project, otherProjects }: ProjectDetailProps) {
  return (
    <article data-accent="energy">
      <header className="relative overflow-hidden smoke-still pt-10 pb-28">
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 500"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-24 w-full enter-slash md:h-full"
        >
          <path
            d="M0 488C700 478 1080 420 1200 60C1110 446 720 498 0 497Z"
            className="fill-accent"
          />
        </svg>
        <Container className="relative">
          <Link
            href="/#projects"
            className="-ml-1 inline-flex min-h-11 items-center gap-2 px-1 text-muted hover:text-paper"
          >
            <ArrowIcon className="size-5 rotate-180" />
            All projects
          </Link>
          <p className="mt-10 text-lg font-bold text-accent">{project.category}</p>
          <h1 className="relative mt-3 font-display text-[clamp(2.25rem,8.4vw,6.5rem)] leading-none neon-text">
            {project.title}
          </h1>
          <div className="grid gap-10 lg:grid-cols-2">
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed lg:text-xl">
              {project.summary}
            </p>
            <div className="w-full max-w-lg lg:-mt-6 lg:justify-self-end">
              <ProjectArt slug={project.slug} />
            </div>
          </div>
        </Container>
      </header>

      <Container className="space-y-20 py-16 md:space-y-28 md:py-24">
        <Block title="The product">
          <p className="max-w-[60ch] text-lg leading-relaxed">{project.context}</p>
        </Block>

        <Block title="What I did">
          <ul className="max-w-[65ch] space-y-4 text-lg">
            {project.contributions.map((item) => (
              <li key={item} className="border-t border-ink-line pt-4">
                {item}
              </li>
            ))}
          </ul>
        </Block>

        <Block title="What it had to handle">
          <dl className="space-y-8">
            {project.challenges.map(({ title, text }) => (
              <div key={title}>
                <dt className="text-xl font-bold">{title}</dt>
                <dd className="mt-2 max-w-[60ch] text-lg text-paper/85">{text}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Reveal>
          <h2 className="font-display text-2xl md:text-3xl">How it fits together</h2>
          <SystemDiagram diagram={project.diagram} />
        </Reveal>

        <Block title="Main features">
          <ul className="grid gap-x-8 gap-y-3 text-lg sm:grid-cols-2">
            {project.features.map((feature) => (
              <li key={feature} className="border-t border-ink-line pt-3">
                {feature}
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Built with">
          <div className="-mt-4">
            <TagList items={project.technologies} />
          </div>
        </Block>
      </Container>

      {otherProjects.length > 0 ? (
        <nav aria-label="Other projects" className="border-t border-ink-line bg-ink-raised">
          <Container>
            {otherProjects.map(({ slug, title }) => (
              <Link
                key={slug}
                href={`/projects/${slug}`}
                className="group flex items-center justify-between gap-6 py-12 font-display text-[clamp(1.5rem,7vw,3rem)] hover:text-accent"
              >
                {title}
                <ArrowIcon className="size-10 shrink-0 transition-transform duration-300 group-hover:translate-x-2" />
              </Link>
            ))}
          </Container>
        </nav>
      ) : null}
    </article>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal className="grid gap-6 lg:grid-cols-12">
      <h2 className="font-display text-2xl md:text-3xl lg:col-span-4">{title}</h2>
      <div className="lg:col-span-8">{children}</div>
    </Reveal>
  );
}
