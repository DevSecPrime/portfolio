import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { getProjects } from "../services/projectService";
import { ProjectShowcase } from "./ProjectShowcase";

afterEach(cleanup);

it("links each project to its own page", () => {
  render(<ProjectShowcase projects={getProjects()} />);

  for (const { slug, title } of getProjects()) {
    const link = screen.getByRole("link", { name: `See ${title}` });
    expect(link.getAttribute("href")).toBe(`/projects/${slug}`);
  }
});
