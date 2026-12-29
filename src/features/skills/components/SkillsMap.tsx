"use client";

import { useState } from "react";
import type { SkillFilter, SkillGroup } from "../types";

type SkillsMapProps = {
  groups: SkillGroup[];
  filters: SkillFilter[];
};

/** All skills by group. Choosing a project lights the ones used in it like neon signs and
 * turns the others down. Nothing is ever hidden. */
export function SkillsMap({ groups, filters }: SkillsMapProps) {
  const [selected, setSelected] = useState<SkillFilter | null>(null);

  return (
    <>
      <div
        role="group"
        aria-label="Highlight the skills used in a project"
        className="mt-8 flex flex-wrap gap-2"
      >
        <FilterButton title="All skills" isActive={!selected} onSelect={() => setSelected(null)} />
        {filters.map((filter) => (
          <FilterButton
            key={filter.title}
            title={`Used in ${filter.title}`}
            isActive={selected === filter}
            onSelect={() => setSelected(filter)}
          />
        ))}
      </div>
      <div className="mt-10 border-t-2 border-ink-line md:mt-14">
        {groups.map((group) => (
          <div
            key={group.title}
            className="group/row relative grid gap-x-8 gap-y-3 border-b-2 border-ink-line py-6 lg:grid-cols-12 lg:py-7"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-accent neon-box transition-transform duration-500 group-hover/row:scale-x-100"
            />
            <h3 className="font-bold text-accent lg:col-span-3 lg:pt-2 lg:text-lg">
              {group.title}
            </h3>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 font-display text-[clamp(1.2rem,0.9rem+1.3vw,2rem)] leading-snug lg:col-span-9 lg:gap-x-9">
              {group.skills.map((skill) => {
                const isUsed = selected?.skills.includes(skill) ?? false;
                return (
                  <li
                    key={skill}
                    className={`transition duration-300 ${
                      isUsed
                        ? "text-accent underline decoration-2 underline-offset-8 neon-text"
                        : selected
                          ? "text-muted"
                          : "hover:text-accent hover:neon-text"
                    }`}
                  >
                    {skill}
                    {isUsed ? <span className="sr-only">, used in {selected?.title}</span> : null}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}

type FilterButtonProps = {
  title: string;
  isActive: boolean;
  onSelect: () => void;
};

function FilterButton({ title, isActive, onSelect }: FilterButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onSelect}
      className="min-h-11 cursor-pointer border-2 border-paper/40 px-4 transition-colors hover:border-paper aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:font-bold aria-pressed:text-ink aria-pressed:neon-box"
    >
      {title}
    </button>
  );
}
