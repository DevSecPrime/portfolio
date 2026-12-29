import type { ReactNode } from "react";

/** Burst lines from one point, like the background of an action panel. */
const burst = Array.from({ length: 28 }, (_, index) => {
  const angle = (index / 28) * Math.PI * 2;
  const start = 62 + ((index * 37) % 30);
  const point = (radius: number, turn: number) =>
    `${Math.round(150 + Math.cos(turn) * radius)} ${Math.round(100 + Math.sin(turn) * radius)}`;
  return `M${point(start, angle)}L${point(330, angle - 0.03)}L${point(330, angle + 0.03)}Z`;
}).join("");

const star = "M150 48L163 84L201 86L171 109L182 146L150 125L118 146L129 109L99 86L137 84Z";

const drawings: Record<string, ReactNode> = {
  Anime: (
    <>
      <path d={burst} className="fill-accent/35 stroke-none" />
      <path d={star} className="fill-ink" />
    </>
  ),
  "AI and new technology": (
    <>
      <path d="M70 60L150 100L62 142M150 100L234 48M150 100L240 104M150 100L222 158M70 60L62 142M234 48L240 104L222 158" />
      {["70 60", "62 142", "234 48", "240 104", "222 158"].map((at) => (
        <circle key={at} r="9" transform={`translate(${at})`} className="fill-ink" />
      ))}
      <path
        d="M150 62C154 90 160 96 188 100C160 104 154 110 150 138C146 110 140 104 112 100C140 96 146 90 150 62Z"
        className="fill-accent"
      />
    </>
  ),
  "Travel and mountains": (
    <>
      <circle cx="205" cy="62" r="30" className="fill-accent stroke-none" />
      <path d="M-20 190L82 62L128 122L168 78L320 200" className="fill-ink" />
      <path d="M58 92L74 100L84 88L98 102L107 95M150 98L166 104L176 94L190 104" />
      <path d="M130 200C150 170 110 160 134 140" strokeDasharray="8 8" />
    </>
  ),
  Gaming: (
    <>
      <path
        d="M96 62H204C236 62 250 122 244 146C240 164 218 164 206 146L194 128H106L94 146C82 164 60 164 56 146C50 122 64 62 96 62Z"
        className="fill-ink"
      />
      <path d="M104 80V108M90 94H118" />
      <path d="M194 74L202 84H186ZM214 94A6 6 0 1 1 202 94A6 6 0 1 1 214 94M188 88V100H176V88Z" />
    </>
  ),
  Exploring: (
    <>
      <circle cx="150" cy="100" r="62" className="fill-ink" />
      <circle cx="150" cy="100" r="74" strokeDasharray="2 12" />
      <path d="M178 62L160 110L122 138L140 90Z" className="fill-accent" />
      <circle cx="150" cy="100" r="5" className="fill-ink" />
    </>
  ),
};

/** The neon drawing for an interest. A new interest gets the star until it has its own. */
export function InterestArt({ interest }: { interest: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 200"
      preserveAspectRatio="xMidYMid slice"
      strokeLinejoin="round"
      strokeLinecap="round"
      className="absolute inset-0 size-full fill-none stroke-accent stroke-3 neon-art transition-transform duration-500 group-hover:scale-110"
    >
      {drawings[interest] ?? <path d={star} />}
    </svg>
  );
}
