import { expect, it, vi } from "vitest";
import { createDoodleTrail } from "./doodleTrail";

/** Just the parts of a canvas context that the trail uses. */
function createContext() {
  const stroke = vi.fn();
  const methods = { save: vi.fn(), restore: vi.fn(), translate: vi.fn(), rotate: vi.fn() };
  const path = { beginPath: vi.fn(), moveTo: vi.fn(), lineTo: vi.fn(), stroke };
  return { context: { ...methods, ...path } as unknown as CanvasRenderingContext2D, stroke };
}

it("has nothing to draw until the pointer moves", () => {
  expect(createDoodleTrail().draw(createContext().context, 0)).toBe(false);
});

it("draws the recent path and ends by itself", () => {
  const trail = createDoodleTrail();
  const { context, stroke } = createContext();
  trail.add(0, 0, 0);
  trail.add(200, 0, 10);

  expect(trail.draw(context, 20)).toBe(true);
  expect(stroke).toHaveBeenCalled();
  expect(trail.draw(context, 2000)).toBe(false);
});

it("forgets everything when it is cleared", () => {
  const trail = createDoodleTrail();
  trail.add(0, 0, 0);
  trail.clear();

  expect(trail.draw(createContext().context, 1)).toBe(false);
});
