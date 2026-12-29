import { glyphForHash, loaderGlyphs } from "@/content/loader";

export type ParsedHashLink = {
  kind: "hash";
  target: HTMLElement;
  hash: string;
  glyph: string;
  sectionId: string | null;
};

export type ParsedRouteLink = {
  kind: "route";
  pathname: string;
  hash: string;
  glyph: string;
};

export type ParsedSiteLink = { kind: "skip" } | ParsedHashLink | ParsedRouteLink;

function sectionIdFromHash(hash: string): string | null {
  if (!hash || hash === "#") return null;
  const id = hash.startsWith("#") ? hash.slice(1) : hash;
  return id || null;
}

/**
 * Resolves same-page section links handled by SmoothScroll. Returns null when the browser should navigate normally.
 */
export function parseSamePageSectionLink(event: MouseEvent): ParsedHashLink | null {
  if (event.defaultPrevented || event.button !== 0) return null;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null;

  const link = event.target instanceof Element ? event.target.closest("a") : null;
  if (!link || link.target || link.origin !== location.origin) return null;
  if (link.pathname !== location.pathname) return null;

  if (link.hash === "#main") return null;
  if (link.pathname !== "/" && link.hash) return null;

  const target = link.hash ? document.getElementById(link.hash.slice(1)) : document.body;
  if (!target) return null;

  const hash = link.hash || "";
  const sectionId = sectionIdFromHash(hash);
  const glyph = hash ? glyphForHash(hash) : loaderGlyphs.home;

  return { kind: "hash", target, hash, glyph, sectionId };
}

/**
 * Internal links that change the pathname (project pages, home from a project, cross-page hashes).
 */
export function parseRouteLink(anchor: HTMLAnchorElement): ParsedRouteLink | null {
  if (anchor.target || anchor.origin !== location.origin) return null;
  if (anchor.pathname === location.pathname) {
    return null;
  }

  const pathname = anchor.pathname;
  const hash = anchor.hash;
  let glyph: string = loaderGlyphs.home;
  if (pathname === "/contact") {
    glyph = loaderGlyphs.contact;
  } else if (pathname.startsWith("/projects")) {
    glyph = loaderGlyphs.project;
  } else if (hash) {
    glyph = glyphForHash(hash);
  }

  return { kind: "route", pathname, hash, glyph };
}
