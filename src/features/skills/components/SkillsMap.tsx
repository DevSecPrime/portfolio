"use client";

import { useState } from "react";
import type { SkillFilter, SkillGroup } from "../types";

type SkillsMapProps = {
  groups: SkillGroup[];
  filters: SkillFilter[];
};

/** All skills by group. Choosing a project highlights the ones used in it. Nothing is ever hidden. */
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
      <div className="mt-10 grid gap-px bg-ink-line sm:-mx-6 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((group) => (
          <div key={group.title} className="bg-ink py-6 sm:px-6">
            <h3 className="font-bold text-accent">{group.title}</h3>
            <ul className="mt-4 columns-2 space-y-1.5 text-lg sm:columns-1">
              {group.skills.map((skill) => {
                const isUsed = selected?.skills.includes(skill) ?? false;
                return (
                  <li
                    key={skill}
                    className={`w-fit transition-colors duration-300 ${
                      isUsed ? "bg-accent px-2 font-bold text-ink" : selected ? "text-muted" : ""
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
      className="min-h-11 cursor-pointer border-2 border-paper/40 px-4 transition-colors hover:border-paper aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:font-bold aria-pressed:text-ink"
    >
      {title}
    </button>
  );
}
