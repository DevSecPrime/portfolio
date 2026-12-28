import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { ProjectList } from "./ProjectList";

it("links each project to its own page", () => {
  render(<ProjectList projects={[{ slug: "demo", title: "Demo", summary: "A demo" }]} />);

  expect(screen.getByRole("link", { name: "Demo" }).getAttribute("href")).toBe("/projects/demo");
});

it("shows a message when there are no projects", () => {
  render(<ProjectList projects={[]} />);

  expect(screen.getByText("Projects will be added soon.")).toBeTruthy();
});
