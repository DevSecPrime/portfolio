import { afterEach, describe, expect, it } from "vitest";
import { getSectionAtMiddle } from "./sectionInView";

describe("getSectionAtMiddle", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("returns the first section when none have reached the middle yet", () => {
    const hero = document.createElement("section");
    hero.id = "hero";
    document.body.append(hero);
    Object.defineProperty(window, "innerHeight", { value: 800, configurable: true });
    hero.getBoundingClientRect = () =>
      ({ top: 400, bottom: 1200, left: 0, right: 0, width: 0, height: 0 }) as DOMRect;

    expect(getSectionAtMiddle(["hero", "about"])).toBe("hero");
  });
});
