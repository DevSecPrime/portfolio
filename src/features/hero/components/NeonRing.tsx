/** A thin neon ring with small marks around the sun. HeroScene turns it while scrolling. Decoration only. */
export function NeonRing() {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 400" className="size-full enter-sun overflow-visible">
      <g data-ring className="origin-center fill-none">
        <circle
          cx="200"
          cy="200"
          r="184"
          pathLength="100"
          strokeDasharray="38 12"
          className="stroke-flame/20 stroke-[9]"
        />
        <circle
          cx="200"
          cy="200"
          r="184"
          pathLength="100"
          strokeDasharray="38 12"
          className="stroke-flame stroke-2"
        />
        <circle
          cx="200"
          cy="200"
          r="197"
          strokeDasharray="1.5 11"
          className="stroke-water stroke-[7]"
        />
        <path d="M200 -8L209 8H191ZM200 408L209 392H191Z" className="fill-water" />
      </g>
    </svg>
  );
}
