import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { SkillsExplorer } from "./SkillsExplorer";

afterEach(cleanup);

const groups = [
  { id: "a", title: "Backend", summary: "Services", skills: [{ name: "NestJS" }] },
  { id: "b", title: "Cloud", summary: "Servers", skills: [{ name: "Docker", isLearning: true }] },
];
const filters = [{ title: "Alpha", skills: ["NestJS"] }];

it("always shows every skill, and says which ones are still being learned", () => {
  render(<SkillsExplorer groups={groups} filters={filters} />);

  const names = screen.getAllByRole("listitem").map((item) => item.textContent);
  expect(names).toContain("NestJS");
  expect(names).toContain("Docker (learning)");
});

it("dims the skills that the chosen project does not use, and undoes it on a second press", () => {
  const { container } = render(<SkillsExplorer groups={groups} filters={filters} />);
  const button = screen.getByRole("button", { name: "Used in Alpha" });
  const getDimmed = () =>
    [...container.querySelectorAll("li[data-dimmed]")].map((item) => item.textContent);

  fireEvent.click(button);
  expect(button.getAttribute("aria-pressed")).toBe("true");
  expect(getDimmed()).toEqual(["Docker (learning)"]);

  fireEvent.click(button);
  expect(getDimmed()).toEqual([]);
});
