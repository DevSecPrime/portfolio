import { expect, it } from "vitest";
import { about } from "./about";
import { education, experience } from "./experience";
import { interests } from "./interests";
import { learningGroups } from "./learning";
import { projects } from "./projects";
import { navigation, site } from "./site";
import { serviceOfferings } from "./services";
import { skillGroups } from "./skills";

it("gives every project its own address", () => {
  const slugs = projects.map(({ slug }) => slug);

  expect(new Set(slugs).size).toBe(slugs.length);
});

it("only links projects to skills that are listed", () => {
  const known = skillGroups.flatMap(({ skills }) => skills);

  expect(projects.flatMap(({ skills }) => skills).filter((name) => !known.includes(name))).toEqual(
    [],
  );
});

it("keeps technologies that are still being learned out of the skills", () => {
  const learning = learningGroups.flatMap(({ topics }) => topics);

  expect(skillGroups.flatMap(({ skills }) => skills).filter((s) => learning.includes(s))).toEqual(
    [],
  );
});

it("contains no phone number or full date, such as a date of birth", () => {
  const text = JSON.stringify([
    site,
    navigation,
    about,
    experience,
    education,
    projects,
    skillGroups,
    learningGroups,
    interests,
    serviceOfferings,
  ]);

  expect(text).not.toMatch(/\+\d{2}|\d{10}/);
  expect(text).not.toMatch(/\d{4}-\d{2}-\d{2}|\d{1,2}[/.]\d{1,2}[/.]\d{4}/);
});
