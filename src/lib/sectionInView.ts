/** The section whose top has passed the middle of the viewport, or null above the first one. */
export function getSectionAtMiddle(sectionIds: readonly string[]): string | null {
  const middle = window.innerHeight / 2;
  const sections = sectionIds.flatMap((id) => {
    const section = document.getElementById(id);
    return section ? [section] : [];
  });
  const passed = sections.filter((section) => section.getBoundingClientRect().top <= middle);
  if (passed.length === 0) {
    return sectionIds[0] ?? null;
  }
  return passed.at(-1)?.id ?? null;
}
