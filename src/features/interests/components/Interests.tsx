import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";
import { InterestArt } from "./InterestArt";

/**
 * Place, cut and color of each panel on the page. On large screens slanted neighbors overlap, which leaves an even
 * white gap between them. A sixth interest starts again with the first shape.
 */
const panels = [
  {
    accent: "flame",
    shape: "sm:col-span-7 sm:[clip-path:polygon(0_0,100%_0,calc(100%-5rem)_100%,0_100%)]",
  },
  {
    accent: "energy",
    shape:
      "sm:col-span-5 sm:-ml-[4.25rem] sm:pl-[4.25rem] sm:[clip-path:polygon(5rem_0,100%_0,100%_100%,0_100%)]",
  },
  {
    accent: "water",
    shape: "sm:col-span-4 sm:[clip-path:polygon(0_0,calc(100%-3rem)_0,100%_100%,0_100%)]",
  },
  {
    accent: "flame",
    shape:
      "sm:col-span-4 sm:-ml-9 sm:pl-9 sm:[&>p]:left-14 sm:[clip-path:polygon(0_0,100%_0,calc(100%-3rem)_100%,3rem_100%)]",
  },
  {
    accent: "energy",
    shape: "sm:col-span-4 sm:-ml-9 sm:pl-9 sm:[clip-path:polygon(3rem_0,100%_0,100%_100%,0_100%)]",
  },
] as const;

/** The hobbies as one page of a manga: slanted panels on paper, each with its own neon drawing. */
export function Interests({ interests }: { interests: string[] }) {
  return (
    <Section id="interests" title="Beyond code" className="bg-paper text-ink">
      <div
        aria-hidden="true"
        className="absolute -top-40 -right-10 hidden size-72 halftone [mask-image:radial-gradient(closest-side,#000,transparent)] text-ink/25 md:block"
      />
      <Reveal stagger className="relative mt-10 grid gap-3 sm:grid-cols-12 md:mt-14">
        {interests.map((interest, index) => {
          const { accent, shape } = panels[index % panels.length]!;
          return (
            <div
              key={interest}
              data-accent={accent}
              className={`group relative h-52 overflow-hidden bg-ink text-paper sm:h-64 lg:h-80 ${shape}`}
            >
              <InterestArt interest={interest} />
              <p className="absolute bottom-4 left-4 max-w-[calc(100%-4rem)] bg-paper px-3 py-1.5 font-display text-lg text-ink lg:text-2xl">
                {interest}
              </p>
            </div>
          );
        })}
      </Reveal>
    </Section>
  );
}
