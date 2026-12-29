import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { skillsRoadmapLevels } from "@/content/skillsRoadmap";
import { projectUsageFromFilters } from "../projectUsage";
import { SkillsRoadmap } from "./SkillsRoadmap";

afterEach(cleanup);

const filters = [
  {
    slug: "alpha",
    title: "Alpha",
    skills: ["TypeScript", "NestJS"],
  },
];

const usage = projectUsageFromFilters(filters);

it("selects a skill and shows project usage", () => {
  render(<SkillsRoadmap levels={skillsRoadmapLevels} filters={filters} usage={usage} />);

  fireEvent.click(screen.getByRole("button", { name: /^NestJS/i }));

  const live = screen.getByText((_, element) => element?.getAttribute("aria-live") === "polite");
  expect(live.textContent).toMatch(/used in Alpha/);
});

it("dims skills outside the chosen project filter", () => {
  render(<SkillsRoadmap levels={skillsRoadmapLevels} filters={filters} usage={usage} />);

  fireEvent.click(screen.getByRole("button", { name: "Used in Alpha" }));

  expect(screen.getByRole("button", { name: "Used in Alpha" }).getAttribute("aria-pressed")).toBe(
    "true",
  );
});
