type SectionLink = { target: HTMLElement; hash: string };

/**
 * The part of the current page that a click leads to, or null when the browser or Next.js should handle the
 * click, for example for another page, a new tab or the skip link.
 */
export function getSectionLink(event: MouseEvent): SectionLink | null {
  if (event.defaultPrevented || event.button !== 0) return null;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null;

  const link = event.target instanceof Element ? event.target.closest("a") : null;
  if (!link || link.target || link.origin !== location.origin) return null;
  if (link.pathname !== location.pathname || link.hash === "#main") return null;

  const target = link.hash ? document.getElementById(link.hash.slice(1)) : document.body;
  return target ? { target, hash: link.hash } : null;
}
