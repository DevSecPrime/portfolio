import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";

export function Interests({ interests }: { interests: string[] }) {
  return (
    <Section id="interests" title="Beyond code" accent="energy">
      <Reveal stagger className="mt-10 md:mt-14">
        {interests.map((interest) => (
          <p
            key={interest}
            className="group relative border-t-2 border-ink-line py-5 font-display text-[clamp(1.5rem,5vw,3.75rem)] leading-tight last:border-b-2"
          >
            <span
              aria-hidden="true"
              className="absolute -top-0.5 left-0 h-0.5 w-full origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
            />
            {interest}
          </p>
        ))}
      </Reveal>
    </Section>
  );
}
