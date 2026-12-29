import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { getProjects } from "../services/projectService";
import { ProjectCard } from "./ProjectCard";

vi.mock("./SystemMap", () => ({ SystemMap: () => null }));
afterEach(cleanup);

it("links each project to its own page", () => {
  for (const [index, project] of getProjects().entries()) {
    render(<ProjectCard project={project} index={index} />);
    const link = screen.getByRole("link", { name: `See ${project.title}` });
    expect(link.getAttribute("href")).toBe(`/projects/${project.slug}`);
  }
});
