import { describe, expect, it, vi } from "vitest";
import { getProjectBySlug, getProjects } from "./projectService";

vi.mock("@/content/projects", () => ({
  projects: [
    { slug: "first", title: "First", summary: "First project" },
    { slug: "second", title: "Second", summary: "Second project" },
  ],
}));

describe("projectService", () => {
  it("returns every project in order", () => {
    expect(getProjects().map((project) => project.slug)).toEqual(["first", "second"]);
  });

  it("finds a project by slug", () => {
    expect(getProjectBySlug("second")?.title).toBe("Second");
  });

  it("returns undefined for an unknown slug", () => {
    expect(getProjectBySlug("missing")).toBeUndefined();
  });
});
