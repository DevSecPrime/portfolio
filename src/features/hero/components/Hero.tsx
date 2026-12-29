import Image from "next/image";
import { PlayInView } from "@/components/motion/PlayInView";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { HeroScene } from "./HeroScene";
import { HeroWord } from "./HeroWord";
import { Petals } from "./Petals";
import { ScrollHint } from "./ScrollHint";

type HeroProps = {
  name: string;
  headline: string;
  intro: string;
  word: { english: string; japanese: string };
  facts: { label: string; value: string }[];
};

/**
 * The opening: a red sun, one oversized word, and the portrait in front of both. The entrance runs from back to
 * front: sun, petals, portrait, type, and then the details.
 */
export function Hero({ name, headline, intro, word, facts }: HeroProps) {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="[container-type:size] relative h-svh min-h-[42rem] overflow-clip bg-ink max-[374px]:min-h-[47rem] lg:min-h-[40rem]"
    >
      <HeroScene
        backdrop={
          <div className="absolute inset-0 bg-[radial-gradient(75%_55%_at_50%_100%,var(--color-navy),transparent)]" />
        }
        sun={
          <div
            className="absolute top-[31%] left-1/2 size-[min(92vw,46cqh)] -translate-1/2 enter-sun rounded-full bg-[radial-gradient(circle_at_50%_25%,#f0563c,#d83a21)] lg:top-[53%] lg:size-[min(46vw,74cqh)]"
            style={{ "--delay": "0.05s" }}
          />
        }
        word={<HeroWord {...word} />}
        figure={
          <div className="absolute bottom-[27%] left-1/2 aspect-[1100/1414] h-[47cqh] -translate-x-1/2 lg:bottom-0 lg:h-[80cqh]">
            <Image
              src="/images/aryan-hero.webp"
              alt={`Anime-style portrait of ${name}, standing with arms crossed`}
              fill
              preload
              sizes="(min-width: 1024px) 63svh, 37svh"
              className="enter-figure object-contain object-bottom"
              style={{ "--delay": "0.35s" }}
            />
          </div>
        }
      />

      <PlayInView className="pointer-events-none absolute inset-0 overflow-clip">
        <Petals />
      </PlayInView>

      {/* Lets the portrait sink into the dark, so the text in front of it stays readable. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-linear-to-t from-ink from-55% to-transparent lg:h-[34%] lg:from-0%" />

      <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-[1440px] flex-col gap-6 px-5 pb-8 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:pb-12">
        <div className="lg:max-w-[23rem] xl:max-w-[25rem]">
          <h1
            id="hero-title"
            className="enter-rise font-display text-[clamp(1.75rem,1.2rem+1.9vw,2.875rem)] leading-[1.08]"
            style={{ "--delay": "0.95s" }}
          >
            {headline}
          </h1>
          <p
            className="mt-4 enter-rise leading-relaxed text-paper/85 max-sm:text-[0.9375rem]"
            style={{ "--delay": "1.05s" }}
          >
            {intro}
          </p>
          <div className="mt-6 flex enter-rise flex-wrap gap-3" style={{ "--delay": "1.15s" }}>
            <ButtonLink href="/#projects">See my work</ButtonLink>
            <ButtonLink href="/#contact" variant="outline">
              Contact me
            </ButtonLink>
          </div>
        </div>

        <dl
          className="hidden w-[15rem] enter-rise lg:block xl:w-[17rem]"
          style={{ "--delay": "1.15s" }}
        >
          {facts.map(({ label, value }) => (
            <div key={label} className="border-t border-paper/20 py-3.5">
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="mt-0.5 font-bold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <ScrollHint />
    </section>
  );
}
