const LINE_COUNT = 56;

/** One thin wedge that points at the center of the drawing. */
function getWedge(index: number): string {
  const angle = (index / LINE_COUNT) * Math.PI * 2;
  // Uneven lengths and widths, so the lines look inked by hand.
  const start = 300 + ((index * 67) % 110);
  const width = 0.006 + ((index * 31) % 10) / 900;
  const point = (radius: number, turn: number) =>
    `${Math.round(500 + Math.cos(turn) * radius)} ${Math.round(500 + Math.sin(turn) * radius)}`;
  return `M${point(start, angle)}L${point(2000, angle - width)}L${point(2000, angle + width)}Z`;
}

const lines = Array.from({ length: LINE_COUNT }, (_, index) => getWedge(index)).join("");

/** Manga focus lines that pull the eye to the figure. Decoration only. */
export function FocusLines() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 1000"
      className="pointer-events-none absolute bottom-[-12%] left-1/2 -z-10 h-[90%] -translate-x-1/2 overflow-visible lg:top-1/2 lg:left-[74%] lg:h-[120%] lg:-translate-y-1/2"
    >
      <path d={lines} className="fill-ink-line/60" />
    </svg>
  );
}
