import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { Project } from "../types";
import { ProjectArt } from "./ProjectArt";
import { ProjectScene } from "./ProjectScene";
import { TagList } from "./TagList";

/** The Projects section of the home page. Each project opens like the title card of an episode. */
export function ProjectShowcase({ projects }: { projects: Project[] }) {
  return (
    <div data-accent="energy">
      <Section
        id="projects"
        title="Projects"
        accent="energy"
        mark="力"
        className="pt-12! pb-12! lg:pt-20! lg:pb-16!"
      >
        <p className="mt-5 max-w-[50ch] text-lg text-muted">
          Two production platforms I worked on as a backend developer.
        </p>
      </Section>
      {projects.map((project, index) => (
        <ProjectScene key={project.slug} isMirrored={index % 2 === 1}>
          <article aria-labelledby={`${project.slug}-title`} className="h-full">
            <Container className="grid h-full content-center gap-10 py-16 lg:grid-cols-12 lg:py-10">
              <div className="lg:col-span-12">
                <p className="text-lg font-bold text-accent">{project.category}</p>
                <h3
                  id={`${project.slug}-title`}
                  className="mt-3 font-display text-[clamp(2.25rem,8.4vw,6.5rem)] leading-none neon-text"
                >
                  {project.title}
                </h3>
              </div>
              <div className={index % 2 === 1 ? "lg:order-last lg:col-span-6" : "lg:col-span-6"}>
                <p className="max-w-[46ch] text-lg leading-relaxed lg:text-xl">{project.summary}</p>
                <h4 className="mt-8 font-bold">Built with</h4>
                <TagList items={project.technologies} />
                <div className="mt-8">
                  <ButtonLink href={`/projects/${project.slug}`}>See {project.title}</ButtonLink>
                </div>
              </div>
              <div className="mx-auto w-full max-w-lg lg:col-span-6 lg:max-w-none lg:self-center">
                <ProjectArt slug={project.slug} />
              </div>
            </Container>
          </article>
        </ProjectScene>
      ))}
    </div>
  );
}
