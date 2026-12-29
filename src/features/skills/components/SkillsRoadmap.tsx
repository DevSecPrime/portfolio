"use client";

import { useCallback, useId, useMemo, useRef, useState } from "react";
import { gsap, MOTION_ALLOWED, SCROLL_TOGGLE, useGSAP } from "@/lib/motion";
import type { RoadmapLevel, SkillFilter, SkillProjectUsage } from "../types";
import { projectLabels } from "../projectUsage";

type SkillsRoadmapProps = {
  levels: readonly RoadmapLevel[];
  filters: SkillFilter[];
  usage: SkillProjectUsage;
};

export function SkillsRoadmap({ levels, filters, usage }: SkillsRoadmapProps) {
  const root = useRef<HTMLDivElement>(null);
  const spine = useRef<SVGSVGElement>(null);
  const baseId = useId();
  const [projectFilter, setProjectFilter] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<Set<string>>(
    () => new Set([levels[0]?.id, levels[1]?.id].filter(Boolean) as string[]),
  );
  const [focusedSkill, setFocusedSkill] = useState<string | null>(null);

  const filteredSkills = useMemo(() => {
    if (!projectFilter) return null;
    return new Set(filters.find((f) => f.slug === projectFilter)?.skills ?? []);
  }, [projectFilter, filters]);

  const toggleLevel = useCallback((id: string) => {
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_ALLOWED, () => {
        gsap.from("[data-roadmap-level]", {
          x: -20,
          opacity: 0,
          duration: 0.55,
          ease: "power3.out",
          stagger: 0.07,
          scrollTrigger: {
            trigger: root.current,
            start: "top 80%",
            toggleActions: SCROLL_TOGGLE,
          },
        });
        const line = spine.current?.querySelector("[data-spine-line]");
        if (line) {
          gsap.fromTo(
            line,
            { scaleY: 0, transformOrigin: "top center" },
            {
              scaleY: 1,
              duration: 1.1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: root.current,
                start: "top 85%",
                toggleActions: SCROLL_TOGGLE,
              },
            },
          );
        }
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [levels.length] },
  );

  return (
    <div ref={root} className="relative mt-10 min-w-0 md:mt-14">
      <div
        role="group"
        aria-label="Highlight skills used in a project"
        className="flex flex-wrap gap-2"
      >
        <FilterChip
          label="All skills"
          pressed={projectFilter === null}
          onPress={() => {
            setProjectFilter(null);
            setFocusedSkill(null);
          }}
        />
        {filters.map(({ slug, title }) => (
          <FilterChip
            key={slug}
            label={`Used in ${title}`}
            pressed={projectFilter === slug}
            onPress={() => {
              setProjectFilter(slug);
              setFocusedSkill(null);
            }}
          />
        ))}
      </div>

      {focusedSkill ? (
        <p className="mt-4 min-h-6 text-sm text-muted" aria-live="polite">
          <span className="font-bold text-paper">{focusedSkill}</span>
          {usage[focusedSkill]?.length ? (
            <>
              {" "}
              — used in{" "}
              {usage[focusedSkill]
                .map(
                  (slug) =>
                    filters.find((f) => f.slug === slug)?.title ?? projectLabels[slug] ?? slug,
                )
                .join(" and ")}
            </>
          ) : (
            " — not linked to a showcased project yet"
          )}
        </p>
      ) : (
        <p className="mt-4 text-sm text-muted">
          Expand a level or select a technology to see project links.
        </p>
      )}

      <div className="relative mt-8 md:mt-10">
        <svg
          ref={spine}
          aria-hidden="true"
          viewBox="0 0 12 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute top-2 bottom-2 left-[0.65rem] hidden w-3 md:block lg:left-4"
        >
          <line
            data-spine-line
            x1="6"
            y1="0"
            x2="6"
            y2="100"
            className="stroke-water stroke-[3] neon-art"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <ol className="flex flex-col gap-4 md:gap-5">
          {levels.map((level) => (
            <RoadmapLevelItem
              key={level.id}
              level={level}
              baseId={baseId}
              isOpen={expanded.has(level.id)}
              onToggle={() => toggleLevel(level.id)}
              usage={usage}
              filteredSkills={filteredSkills}
              focusedSkill={focusedSkill}
              onFocusSkill={setFocusedSkill}
            />
          ))}
        </ol>
      </div>
    </div>
  );
}

type RoadmapLevelItemProps = {
  level: RoadmapLevel;
  baseId: string;
  isOpen: boolean;
  onToggle: () => void;
  usage: SkillProjectUsage;
  filteredSkills: Set<string> | null;
  focusedSkill: string | null;
  onFocusSkill: (skill: string) => void;
};

function RoadmapLevelItem({
  level,
  baseId,
  isOpen,
  onToggle,
  usage,
  filteredSkills,
  focusedSkill,
  onFocusSkill,
}: RoadmapLevelItemProps) {
  const panelId = `${baseId}-${level.id}-panel`;
  const headingId = `${baseId}-${level.id}-heading`;

  return (
    <li data-roadmap-level className="relative min-w-0 pl-0 md:pl-10 lg:pl-12">
      <span
        aria-hidden="true"
        className="absolute top-5 left-0 hidden size-3 rounded-full border-2 border-water bg-ink neon-box md:block"
      />
      <div className="border-2 border-ink-line bg-ink-raised/80 backdrop-blur-sm transition-colors duration-300 hover:border-water/50">
        <button
          type="button"
          id={headingId}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center gap-4 px-4 py-4 text-left transition-colors sm:px-5 sm:py-5"
        >
          <span className="font-mono text-sm font-bold text-water tabular-nums">
            {String(level.level).padStart(2, "0")}
          </span>
          <span className="flex-1 font-display text-xl leading-tight text-paper sm:text-2xl">
            {level.title}
          </span>
          <span
            aria-hidden="true"
            className={`text-water transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
          >
            ▾
          </span>
        </button>
        <div
          id={panelId}
          role="region"
          aria-labelledby={headingId}
          className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
        >
          <div className="overflow-hidden">
            <div className="space-y-6 border-t border-ink-line px-4 pt-4 pb-5 sm:px-5 sm:pt-5 sm:pb-6">
              {level.branches.map((branch) => (
                <div key={branch.id}>
                  <h3 className="text-xs font-bold tracking-[0.16em] text-water uppercase">
                    {branch.title}
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {branch.skills.map((skill) => (
                      <li key={skill}>
                        <SkillNode
                          skill={skill}
                          slugs={usage[skill]}
                          dimmed={filteredSkills !== null && !filteredSkills.has(skill)}
                          active={focusedSkill === skill}
                          highlighted={filteredSkills !== null && filteredSkills.has(skill)}
                          onSelect={() => onFocusSkill(skill)}
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

type SkillNodeProps = {
  skill: string;
  slugs: readonly string[] | undefined;
  dimmed: boolean;
  active: boolean;
  highlighted: boolean;
  onSelect: () => void;
};

function SkillNode({ skill, slugs, dimmed, active, highlighted, onSelect }: SkillNodeProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group/skill inline-flex max-w-full min-w-0 flex-col items-start gap-1.5 border px-3 py-2 text-left text-sm transition duration-300 motion-safe:hover:-translate-y-0.5 sm:flex-row sm:items-center sm:gap-2 ${
        active
          ? "border-water bg-water/15 text-paper neon-box"
          : highlighted
            ? "border-water/70 bg-water/10 text-paper"
            : "border-paper/20 bg-ink/60 text-paper hover:border-water hover:neon-box"
      } ${dimmed ? "opacity-35" : "opacity-100"}`}
    >
      <span className="font-bold">{skill}</span>
      {slugs?.length ? (
        <span className="flex flex-wrap gap-1">
          {slugs.map((slug) => (
            <span
              key={slug}
              className="border border-paper/25 px-1.5 py-0.5 text-[0.65rem] font-bold tracking-wide text-water uppercase"
            >
              {projectLabels[slug] ?? slug}
            </span>
          ))}
        </span>
      ) : null}
    </button>
  );
}

function FilterChip({
  label,
  pressed,
  onPress,
}: {
  label: string;
  pressed: boolean;
  onPress: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onPress}
      className="min-h-11 cursor-pointer border-2 border-paper/40 px-3 text-sm transition-colors hover:border-paper aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:font-bold aria-pressed:text-ink aria-pressed:neon-box sm:px-4"
    >
      {label}
    </button>
  );
}
