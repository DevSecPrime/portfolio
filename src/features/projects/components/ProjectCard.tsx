import Link from "next/link";
import { ArrowIcon } from "@/components/ui/icons";
import type { Project } from "../types";
import { SystemMap } from "./SystemMap";
import { SystemStack } from "./SystemStack";
import { TagList } from "./TagList";

/** Each project has its own dark color. */
const COLORS = ["bg-[#1b2244]", "bg-[#43161a]"];

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { slug, title, category, summary, context, contributions, technologies, diagram } = project;

  return (
    <article data-card className="tall-desktop:sticky tall-desktop:top-24">
      <div
        className={`origin-top rounded-[2rem] p-6 sm:p-9 lg:rounded-[2.5rem] lg:p-12 ${COLORS[index % COLORS.length]}`}
      >
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="text-paper/80">{category}</p>
            <h3 className="mt-3 font-display text-[clamp(2.375rem,1.2rem+4vw,4.75rem)] leading-none tracking-[-0.02em]">
              {title}
            </h3>
            <p className="mt-6 max-w-[46ch] text-lg leading-relaxed">{summary}</p>
            <Link
              href={`/projects/${slug}`}
              className="group mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-paper px-7 font-bold text-ink transition-colors hover:bg-vermilion"
            >
              See {title}
              <ArrowIcon className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="self-center">
            <SystemMap diagram={diagram} className="hidden sm:block" />
            <SystemStack diagram={diagram} className="sm:sr-only" />
          </div>
        </div>
        <div className="mt-10 grid gap-8 border-t border-paper/20 pt-8 leading-relaxed lg:grid-cols-3 lg:gap-12">
          <div>
            <h4 className="font-bold">The problem</h4>
            <p className="mt-2 text-paper/85">{context}</p>
          </div>
          <div>
            <h4 className="font-bold">My part</h4>
            <ul className="mt-2 space-y-1.5 text-paper/85">
              {contributions.slice(0, 2).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-bold">Built with</h4>
            <TagList items={technologies} />
          </div>
        </div>
      </div>
    </article>
  );
}
