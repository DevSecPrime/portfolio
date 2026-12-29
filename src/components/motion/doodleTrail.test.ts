import { expect, it, vi } from "vitest";
import { createDoodleTrail } from "./doodleTrail";

/** Just the parts of a canvas context that the trail uses. */
function createContext() {
  const names = "save restore translate rotate beginPath moveTo lineTo quadraticCurveTo arc stroke";
  const methods = Object.fromEntries(names.split(" ").map((name) => [name, vi.fn()]));
  const fill = vi.fn();
  return { context: { ...methods, fill } as unknown as CanvasRenderingContext2D, fill };
}

it("has nothing to draw until the pointer moves", () => {
  expect(createDoodleTrail().draw(createContext().context, 0)).toBe(false);
});

it("draws the recent path as one stroke and ends by itself", () => {
  const trail = createDoodleTrail();
  const { context, fill } = createContext();
  trail.add(0, 0, 0);
  trail.add(200, 0, 10);

  expect(trail.draw(context, 20)).toBe(true);
  expect(fill).toHaveBeenCalledOnce();
  expect(trail.draw(context, 2000)).toBe(false);
});

it("adds a small drawing only after a longer way", () => {
  const trail = createDoodleTrail();
  const { context, fill } = createContext();
  trail.add(0, 0, 0);
  trail.add(400, 0, 10);
  trail.draw(context, 20);

  // The stroke and one petal.
  expect(fill).toHaveBeenCalledTimes(2);
});

it("forgets everything when it is cleared", () => {
  const trail = createDoodleTrail();
  trail.add(0, 0, 0);
  trail.clear();

  expect(trail.draw(createContext().context, 1)).toBe(false);
});
