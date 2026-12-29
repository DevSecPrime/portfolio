import type { ReactNode } from "react";
import type { ServiceSign } from "../types";

/** The signs, drawn like family crests inside a circle of 100 by 100. */
const SIGNS: Record<ServiceSign, ReactNode> = {
  // Two brackets around a dot.
  api: (
    <>
      <path d="M38 30 20 50 38 70M62 30 80 50 62 70" />
      <circle cx="50" cy="50" r="6" fill="currentColor" stroke="none" />
    </>
  ),
  // A stack of three vessels.
  database: (
    <path d="M28 32C28 22 72 22 72 32S28 42 28 32V68C28 78 72 78 72 68V32M28 44C28 54 72 54 72 44M28 56C28 66 72 66 72 56" />
  ),
  // Rings that spread on water.
  live: (
    <>
      <circle cx="50" cy="50" r="6" fill="currentColor" stroke="none" />
      <path d="M36 64A20 20 0 0 1 36 36M64 36A20 20 0 0 1 64 64M26 74A34 34 0 0 1 26 26M74 26A34 34 0 0 1 74 74" />
    </>
  ),
  // An old Japanese coin with a square hole.
  coin: (
    <>
      <circle cx="50" cy="50" r="30" />
      <path d="M40 40H60V60H40ZM50 24V32M50 68V76M24 50H32M68 50H76" />
    </>
  ),
  // A key.
  key: (
    <>
      <circle cx="50" cy="35" r="13" />
      <path d="M50 48V80M50 78H62M50 68H59" />
    </>
  ),
  // A four-petal star.
  ai: <path d="M50 20C53 42 58 47 80 50 58 53 53 58 50 80 47 58 42 53 20 50 42 47 47 42 50 20Z" />,
};

/** The two halves of the cloth. Each is fixed at the rod and swings to its own side. */
const HALVES = [
  {
    cloth: "left-0 origin-top-left -skew-x-2 group-focus-within:-skew-x-6 group-hover:-skew-x-6",
    sign: "right-0 translate-x-1/2",
  },
  {
    cloth: "right-0 origin-top-right skew-x-2 group-focus-within:skew-x-6 group-hover:skew-x-6",
    sign: "left-0 -translate-x-1/2",
  },
];

type NorenProps = { sign: ServiceSign; className?: string };

/**
 * A noren, the curtain at the door of a Japanese shop, with the light on inside. It parts when the visitor points
 * at the `group` around it. Decoration only.
 */
export function Noren({ sign, className = "" }: NorenProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden bg-linear-to-b from-[#c98a3c] to-[#fbe9c6] ${className}`}
    >
      <span className="absolute top-[58%] left-1/2 aspect-square h-[62%] -translate-1/2 rounded-full bg-vermilion" />
      {HALVES.map(({ cloth, sign: signPosition }) => (
        <span
          key={cloth}
          className={`absolute top-0 h-[84%] w-1/2 overflow-hidden bg-linear-to-b from-indigo to-[#1d2547] transition-transform duration-700 ease-out-soft group-focus-within:scale-x-[.78] group-hover:scale-x-[.78] ${cloth}`}
        >
          <span className="absolute inset-0 pattern-waves opacity-10" />
          {/* Each half of the cloth carries half of the sign. */}
          <svg
            viewBox="0 0 100 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`absolute top-[54%] aspect-square h-[70%] -translate-y-1/2 text-paper ${signPosition}`}
          >
            <circle cx="50" cy="50" r="46" strokeWidth="3" />
            {SIGNS[sign]}
          </svg>
        </span>
      ))}
      {/* The rod that the cloth hangs from. */}
      <span className="absolute inset-x-0 top-0 h-2.5 bg-[#6b4128]" />
    </div>
  );
}
