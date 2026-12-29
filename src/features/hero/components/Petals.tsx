/** Start (vw), size (px), seconds to fall, head start (s), sideways drift, turn, strength. */
const PETALS = [
  [6, 15, 15, -3, "12vw", "420deg", 0.8],
  [19, 10, 19, -12, "9vw", "-380deg", 0.5],
  [31, 18, 13, -8, "14vw", "300deg", 0.85],
  [46, 9, 21, -2, "8vw", "-460deg", 0.45],
  [58, 14, 16, -14, "-7vw", "360deg", 0.7],
  [69, 20, 12, -6, "11vw", "-320deg", 0.9],
  [81, 11, 18, -10, "-9vw", "440deg", 0.55],
  [92, 16, 14, -1, "-14vw", "-360deg", 0.75],
] as const;

/** A few cherry petals. They only fall while the opening is on screen, and not with reduced motion. */
export function Petals() {
  return (
    <div aria-hidden="true">
      {PETALS.map(([left, size, fall, delay, drift, spin, opacity]) => (
        <svg
          key={left}
          viewBox="0 0 20 20"
          className="absolute top-0 petal"
          style={{
            left: `${left}%`,
            width: size,
            opacity,
            "--fall": `${fall}s`,
            "--delay": `${delay}s`,
            "--drift": drift,
            "--spin": spin,
          }}
        >
          <path d="M10 1c5 3 8 8 6 13-1 3-4 4-6 5-2-1-5-2-6-5C2 9 5 4 8 2l1.4 2Z" fill="#f3b9b0" />
          <path d="M10 6v11" stroke="#d9786b" strokeWidth=".7" />
        </svg>
      ))}
    </div>
  );
}
