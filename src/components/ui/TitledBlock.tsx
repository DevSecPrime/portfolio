import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";

type TitledBlockProps = { title: string; children: ReactNode };

/** One part of a detail page: the title on the left and its content on the right. */
export function TitledBlock({ title, children }: TitledBlockProps) {
  return (
    <Reveal className="grid gap-6 lg:grid-cols-12">
      <h2 className="font-display text-heading lg:col-span-4">{title}</h2>
      <div className="lg:col-span-8">{children}</div>
    </Reveal>
  );
}
