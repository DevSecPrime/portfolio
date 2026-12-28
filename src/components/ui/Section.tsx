import type { ReactNode } from "react";
import { Container } from "./Container";

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
  accent?: "water" | "water-deep" | "flame" | "energy";
  /** A large Japanese character behind the section. Decoration only. */
  mark?: string;
  className?: string;
};

/** One section of the home page, with its heading. */
export function Section({ id, title, children, accent, mark, className = "" }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      data-accent={accent}
      className={`relative overflow-x-clip py-20 md:py-28 lg:py-36 ${className}`}
    >
      {mark ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-6 right-0 font-marks text-[clamp(11rem,34vw,30rem)] leading-none text-accent opacity-10 select-none"
        >
          {mark}
        </span>
      ) : null}
      <Container className="relative">
        <h2 id={`${id}-title`} className="font-display text-title">
          {title}
        </h2>
        {children}
      </Container>
    </section>
  );
}
