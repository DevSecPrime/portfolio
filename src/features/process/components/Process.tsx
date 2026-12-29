import { Section } from "@/components/ui/Section";
import type { ProcessStep } from "../types";
import { ProcessSteps } from "./ProcessSteps";

type ProcessProps = {
  heading: { title: string; label: string; japanese: string };
  steps: ProcessStep[];
};

export function Process({ heading, steps }: ProcessProps) {
  return (
    <Section id="process" {...heading} className="bg-ink-raised">
      <ProcessSteps steps={steps} />
    </Section>
  );
}
