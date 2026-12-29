"use client";

import { useState } from "react";
import type { SkillFilter, SkillGroup } from "../types";
import { SkillWheel } from "./SkillWheel";

type SkillsExplorerProps = { groups: SkillGroup[]; filters: SkillFilter[] };

/**
 * Every skill as plain, always visible text. On large screens a wheel beside it shows the group that the visitor
 * points at or chooses. Choosing a project highlights the skills used in it.
 */
export function SkillsExplorer({ groups, filters }: SkillsExplorerProps) {
  const [activeId, setActiveId] = useState(groups[0]?.id);
  const [project, setProject] = useState<SkillFilter | null>(null);
  const active = groups.find(({ id }) => id === activeId) ?? groups[0];
  const isDimmed = (skill: string) => project !== null && !project.skills.includes(skill);

  return (
    <>
      <div className="mt-10 flex flex-wrap items-center gap-3">
        {filters.map((filter) => {
          const isChosen = project?.title === filter.title;
          return (
            <button
              key={filter.title}
              type="button"
              aria-pressed={isChosen}
              onClick={() => setProject(isChosen ? null : filter)}
              className="min-h-11 rounded-full border border-paper/25 px-5 transition-colors hover:border-paper aria-pressed:border-vermilion aria-pressed:bg-vermilion aria-pressed:text-ink"
            >
              Used in {filter.title}
            </button>
          );
        })}
      </div>

      <div className="mt-12 grid items-start gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-16">
        <ul className="border-b border-ink-line">
          {groups.map(({ id, title, summary, skills }) => {
            const isActive = id === active?.id;
            return (
              <li
                key={id}
                onPointerEnter={() => setActiveId(id)}
                className="group border-t border-ink-line py-6 lg:py-7"
              >
                <h3 className="font-display text-heading">
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveId(id)}
                    onFocus={() => setActiveId(id)}
                    // Only large screens have the wheel. Elsewhere there is nothing to choose.
                    className="hidden items-center gap-4 text-left lg:flex"
                  >
                    <span
                      aria-hidden="true"
                      className={`size-3 rounded-full bg-vermilion transition-transform duration-300 ${isActive ? "scale-100" : "scale-0"}`}
                    />
                    <span
                      className={`transition-transform duration-500 ease-out-soft ${isActive ? "" : "-translate-x-7"}`}
                    >
                      {title}
                    </span>
                  </button>
                  <span className="lg:hidden">{title}</span>
                </h3>
                <p className="mt-2 text-muted">{summary}</p>
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-lg">
                  {skills.map(({ name, isLearning }) => (
                    <li
                      key={name}
                      data-dimmed={isDimmed(name) || undefined}
                      className="transition-colors duration-300 data-dimmed:text-paper/55"
                    >
                      {name}
                      {isLearning ? <span className="text-muted"> (learning)</span> : null}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
        {active ? (
          <div aria-hidden="true" className="sticky top-28 hidden lg:block">
            <SkillWheel
              group={active}
              index={groups.indexOf(active)}
              count={groups.length}
              isDimmed={isDimmed}
            />
          </div>
        ) : null}
      </div>
    </>
  );
}
