import type { SkillGroup } from "../types";

type SkillWheelProps = {
  group: SkillGroup;
  index: number;
  count: number;
  isDimmed: (skill: string) => boolean;
};

/** Distance of the names from the center, in percent of the wheel. */
const NAME_RADIUS = 40;
const TICKS = 120;

function getNameStyle(isDimmed: boolean, isLearning = false): string {
  if (isDimmed) return "border-paper/20 bg-ink text-paper/45";
  if (isLearning) return "border-dashed border-paper/60 bg-ink text-paper";
  return "border-paper bg-paper font-bold text-ink";
}

/**
 * A family crest with one petal for each group of skills. It turns until the chosen petal is on top, and the
 * group's tools stand around the rim. Decoration: the same text is in the list beside it.
 */
export function SkillWheel({ group, index, count, isDimmed }: SkillWheelProps) {
  const step = 360 / count;

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[38rem]">
      <svg viewBox="-200 -200 400 400" className="absolute inset-0 size-full overflow-visible">
        <circle r="198" className="fill-navy/60" />
        <g
          className="stroke-paper transition-[rotate] duration-1000 ease-out-soft"
          style={{ rotate: `${index * -step}deg` }}
        >
          {Array.from({ length: TICKS }, (_, tick) => (
            <line
              key={tick}
              y1="-196"
              y2={tick % 10 === 0 ? -183 : -190}
              strokeOpacity={tick % 10 === 0 ? 0.8 : 0.3}
              transform={`rotate(${(tick * 360) / TICKS})`}
            />
          ))}
          {Array.from({ length: count }, (_, petal) => (
            <g key={petal} transform={`rotate(${petal * step})`}>
              <path
                d="M0-34C-34-52-42-84-24-108-14-122-5-116 0-106 5-116 14-122 24-108 42-84 34-52 0-34Z"
                strokeWidth="1.5"
                className={`transition-[fill] duration-500 ${petal === index ? "fill-vermilion stroke-vermilion" : "fill-ink"}`}
              />
              <path d="M0-46V-88" strokeWidth="1.5" strokeOpacity="0.5" />
            </g>
          ))}
          <circle r="25" className="fill-ink" strokeWidth="1.5" />
          <circle r="9" className="fill-vermilion" stroke="none" />
        </g>
      </svg>
      {/* A new key lets the names enter again for each group. */}
      <div key={group.id}>
        {group.skills.map(({ name, isLearning }, position) => {
          const angle = (position / group.skills.length) * Math.PI * 2 - Math.PI / 2;
          return (
            <span
              key={name}
              className="absolute -translate-1/2"
              style={{
                left: `${50 + Math.cos(angle) * NAME_RADIUS * 1.08}%`,
                top: `${50 + Math.sin(angle) * NAME_RADIUS * 1.08}%`,
              }}
            >
              <span className="block enter-rise" style={{ "--delay": `${position * 0.04}s` }}>
                <span
                  className={`block w-max max-w-[9.5rem] rounded-full border px-4 py-2 text-center text-[0.9375rem] leading-tight transition-colors duration-300 ${getNameStyle(isDimmed(name), isLearning)}`}
                >
                  {name}
                </span>
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
