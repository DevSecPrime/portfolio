import { useId } from "react";

/** Bristles of the brush: radius, width, how far the center is off, and strength. */
const BRISTLES = [
  [86, 9, 0, 0, 1],
  [80, 5, 1.5, 0.8, 0.9],
  [92, 4, -1.2, 1, 0.85],
  [75.5, 1.6, 2.2, -0.6, 0.7],
  [96.5, 1.4, -2, 1.6, 0.6],
  [72.5, 0.8, 2.8, 1, 0.5],
  [99, 0.7, -1, -0.4, 0.45],
] as const;

/**
 * A circle painted with one brush stroke. Set the CSS variable `--drawn` (0 to 1) on it or on a parent to show
 * only the first part of the stroke. Decoration only.
 */
export function Enso({ className = "" }: { className?: string }) {
  const maskId = useId();

  return (
    <svg viewBox="0 0 220 220" aria-hidden="true" className={className} fill="none">
      <mask id={maskId}>
        {/* The path that uncovers the stroke. It stops short, as a brush does when it lifts. */}
        <path
          d="M58 189A94 94 0 1 1 98 203"
          stroke="#fff"
          strokeWidth="40"
          pathLength="1"
          className="enso-stroke"
        />
      </mask>
      <g mask={`url(#${maskId})`} stroke="currentColor">
        {BRISTLES.map(([radius, width, x, y, opacity], index) => (
          <circle
            key={radius}
            cx={110 + x}
            cy={110 + y}
            r={radius}
            strokeWidth={width}
            strokeOpacity={opacity}
            strokeLinecap="round"
            // Dry bristles let the paper through near the end of the stroke.
            pathLength="100"
            strokeDasharray={
              index < 1 ? undefined : `${74 - index * 5} ${index} 9 ${4 + index} 100`
            }
            transform={`rotate(${120 + index * 3} 110 110)`}
          />
        ))}
      </g>
    </svg>
  );
}
