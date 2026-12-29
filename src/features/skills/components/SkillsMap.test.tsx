import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { SkillsMap } from "./SkillsMap";

afterEach(cleanup);

it("marks the skills used in the chosen project and keeps the others visible", () => {
  render(
    <SkillsMap
      groups={[{ title: "Languages", skills: ["TypeScript", "JavaScript"] }]}
      filters={[{ slug: "demo", title: "Demo", skills: ["TypeScript"] }]}
    />,
  );

  fireEvent.click(screen.getByRole("button", { name: "Used in Demo" }));

  const items = () => screen.getAllByRole("listitem").map((item) => item.textContent);
  expect(items()).toEqual(["TypeScript, used in Demo", "JavaScript"]);

  fireEvent.click(screen.getByRole("button", { name: "All skills" }));
  expect(items()).toEqual(["TypeScript", "JavaScript"]);
});
