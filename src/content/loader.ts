import type { HomeSectionNav } from "./site";

export type SectionId = HomeSectionNav["sectionId"];

/** Japanese character shown on the loader for each destination. */
export const loaderGlyphs = {
  initial: "始",
  home: "始",
  hero: "始",
  project: "力",
  about: "水",
  experience: "炎",
  projects: "力",
  skills: "技",
  services: "業",
  contact: "結",
} as const;

type LoaderGlyphKey = keyof typeof loaderGlyphs;

export function glyphForSectionId(sectionId: string | null | undefined): string {
  if (sectionId && sectionId in loaderGlyphs) {
    return loaderGlyphs[sectionId as LoaderGlyphKey];
  }
  return loaderGlyphs.home;
}

export function glyphForHash(hash: string): string {
  const id = hash.startsWith("#") ? hash.slice(1) : hash;
  return glyphForSectionId(id || null);
}
