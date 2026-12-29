import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { ArrowIcon } from "@/components/ui/icons";
import type { Project } from "../types";
import { SystemMap } from "./SystemMap";
import { SystemStack } from "./SystemStack";
import { TagList } from "./TagList";

type ProjectDetailProps = {
  project: Project;
  otherProjects: Project[];
};

export function ProjectDetail({ project, otherProjects }: ProjectDetailProps) {
  return (
    <article>
      <header className="relative overflow-clip bg-linear-to-b from-navy to-ink pt-28 pb-16 md:pt-36 md:pb-24">
        <span
          aria-hidden="true"
          className="absolute top-[7vw] right-[-12vw] size-[33vw] enter-sun rounded-full bg-vermilion max-md:top-24 max-md:size-52"
        />
        <Container className="relative">
          <Link
            href="/#projects"
            className="-ml-1 inline-flex min-h-11 items-center gap-2 px-1 hover:underline"
          >
            <ArrowIcon className="size-5 rotate-180" />
            All projects
          </Link>
          <h1 className="mt-16 enter-rise font-display text-[clamp(2.75rem,10.5vw,10rem)] leading-[0.95] tracking-[-0.03em] md:mt-24">
            {project.title}
          </h1>
          <p className="mt-6 text-xl font-bold">{project.category}</p>
          <p className="mt-3 max-w-[52ch] text-lg leading-relaxed text-paper/85 lg:text-xl">
            {project.summary}
          </p>
        </Container>
      </header>

      <Container className="space-y-20 py-16 md:space-y-28 md:py-24">
        <Block title="The product">
          <p className="max-w-[60ch] text-xl leading-relaxed">{project.context}</p>
        </Block>

        <Block title="What I did">
          <ul className="max-w-[65ch] space-y-4 text-lg leading-relaxed">
            {project.contributions.map((item) => (
              <li key={item} className="border-t border-ink-line pt-4">
                {item}
              </li>
            ))}
          </ul>
        </Block>

        <section>
          <h2 className="font-display text-heading">How it fits together</h2>
          <div className="mt-8 rounded-[2rem] bg-navy p-6 sm:p-9 lg:p-14">
            <SystemMap diagram={project.diagram} className="mx-auto hidden max-w-4xl sm:block" />
            <SystemStack diagram={project.diagram} className="sm:sr-only" />
          </div>
          <p className="mt-4 text-muted">
            Simplified. It shows the parts I worked with, not the full system.
          </p>
        </section>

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
          <TagList items={project.technologies} />
        </Block>
      </Container>

      {otherProjects.length > 0 ? (
        <nav aria-label="Other projects" className="bg-ink-raised">
          <Container>
            {otherProjects.map(({ slug, title }) => (
              <Link
                key={slug}
                href={`/projects/${slug}`}
                className="group flex items-center justify-between gap-6 py-14 font-display text-[clamp(1.75rem,7vw,4.5rem)] leading-none transition-colors hover:text-vermilion"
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
      <h2 className="font-display text-heading lg:col-span-4">{title}</h2>
      <div className="lg:col-span-8">{children}</div>
    </Reveal>
  );
}
