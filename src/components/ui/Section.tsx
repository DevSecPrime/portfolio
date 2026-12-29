import type { ReactNode } from "react";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";

type SectionProps = {
  id: string;
  title: string;
  label: string;
  japanese: string;
  children: ReactNode;
  className?: string;
};

/** One section of the home page, with its heading. */
export function Section({ id, title, label, japanese, children, className = "" }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative overflow-x-clip py-28 md:py-36 lg:py-44 ${className}`}
    >
      <Container className="relative">
        <SectionHeading id={`${id}-title`} title={title} label={label} japanese={japanese} />
        {children}
      </Container>
    </section>
  );
}
