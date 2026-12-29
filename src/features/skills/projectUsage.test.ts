import { expect, it } from "vitest";
import { projects } from "@/content/projects";
import { projectUsageFromFilters } from "./projectUsage";

it("maps each showcased project skill to its slug", () => {
  const usage = projectUsageFromFilters(
    projects.map(({ slug, title, skills }) => ({ slug, title, skills })),
  );

  expect(usage.NestJS).toEqual(expect.arrayContaining(["drive2deliver", "simo"]));
  expect(usage["Push Notifications"]).toEqual(["drive2deliver"]);
  expect(usage["Agora SDK"]).toEqual(["simo"]);
});
