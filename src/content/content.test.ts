import { expect, it } from "vitest";
import { about } from "./about";
import { education, experience } from "./experience";
import { interests } from "./interests";
import { learningGroups } from "./learning";
import { processSteps } from "./process";
import { projects } from "./projects";
import { services } from "./services";
import { navigation, sectionHeadings, site } from "./site";
import { skillGroups } from "./skills";

it("gives every project its own address", () => {
  const slugs = projects.map(({ slug }) => slug);

  expect(new Set(slugs).size).toBe(slugs.length);
});

it("only links projects to skills that are listed", () => {
  const known = skillGroups.flatMap(({ skills }) => skills.map(({ name }) => name));

  expect(projects.flatMap(({ skills }) => skills).filter((name) => !known.includes(name))).toEqual(
    [],
  );
});

it("labels exactly the tools that are still being learned", () => {
  const learning = learningGroups.flatMap(({ topics }) => topics);

  for (const { name, isLearning = false } of skillGroups.flatMap(({ skills }) => skills)) {
    expect(isLearning, name).toBe(learning.includes(name));
  }
});

it("lists every skill once", () => {
  const names = skillGroups.flatMap(({ skills }) => skills.map(({ name }) => name));

  expect(new Set(names).size).toBe(names.length);
});

it("offers only services that a project proves, with tools that are really used", () => {
  const known = [
    ...skillGroups.flatMap(({ skills }) => skills.filter(({ isLearning }) => !isLearning)),
    ...projects.flatMap(({ technologies }) => technologies.map((name) => ({ name }))),
  ].map(({ name }) => name);
  const slugs = projects.map(({ slug }) => slug);

  for (const { slug, tools, proof } of services) {
    expect(
      tools.filter((tool) => !known.includes(tool)),
      slug,
    ).toEqual([]);
    expect(proof.length, slug).toBeGreaterThan(0);
    expect(proof.every(({ projectSlug }) => slugs.includes(projectSlug))).toBe(true);
  }
  expect(new Set(services.map(({ slug }) => slug)).size).toBe(services.length);
});

it("contains no phone number or full date, such as a date of birth", () => {
  const text = JSON.stringify([
    site,
    sectionHeadings,
    navigation,
    about,
    experience,
    education,
    projects,
    services,
    skillGroups,
    learningGroups,
    interests,
    processSteps,
  ]);

  expect(text).not.toMatch(/\+\d{2}|\d{10}/);
  expect(text).not.toMatch(/\d{4}-\d{2}-\d{2}|\d{1,2}[/.]\d{1,2}[/.]\d{4}/);
});
