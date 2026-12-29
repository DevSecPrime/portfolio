import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  beginNav,
  finishNav,
  getLoaderSnapshot,
  resetLoaderController,
  setLoaderProgress,
  shouldSkipSectionNav,
  subscribeLoader,
} from "./loaderController";

beforeEach(() => {
  resetLoaderController();
});

afterEach(() => {
  resetLoaderController();
});

describe("shouldSkipSectionNav", () => {
  it("skips when the section is already current and the hash matches", () => {
    expect(shouldSkipSectionNav("about", "#about", "about")).toBe(true);
  });

  it("does not skip when moving to another section", () => {
    expect(shouldSkipSectionNav("projects", "#projects", "about")).toBe(false);
  });
});

describe("navigation loader", () => {
  it("runs begin and finish with one generation", () => {
    const gen = beginNav("力");
    expect(getLoaderSnapshot().phase).toBe("active");
    expect(getLoaderSnapshot().glyph).toBe("力");

    setLoaderProgress(0.5);
    finishNav(false, gen);
    expect(getLoaderSnapshot().phase).toBe("idle");
  });

  it("ignores finish when generation was superseded", () => {
    const first = beginNav("水");
    beginNav("炎");
    finishNav(false, first);
    expect(getLoaderSnapshot().phase).toBe("active");
    expect(getLoaderSnapshot().glyph).toBe("炎");
  });

  it("notifies subscribers", () => {
    const seen: string[] = [];
    const stop = subscribeLoader((snap) => seen.push(snap.phase));
    beginNav("結");
    stop();
    expect(seen).toContain("idle");
    expect(seen).toContain("active");
  });
});
