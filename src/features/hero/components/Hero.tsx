import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { HeroScene } from "./HeroScene";
import { Smoke } from "./Smoke";

type HeroProps = {
  name: string;
  jobTitle: string;
  headline: string;
  intro: string;
  githubUrl: string;
  linkedinUrl: string;
};

const socialLink =
  "inline-flex size-12 items-center justify-center text-paper transition-colors hover:text-flame";

export function Hero({ name, jobTitle, headline, intro, githubUrl, linkedinUrl }: HeroProps) {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-ink smoke-still lg:min-h-[calc(100svh-4rem)]"
    >
      <Smoke />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 enter-smoke bg-[radial-gradient(70%_60%_at_60%_60%,#6d7f96,#0b0c10)] opacity-0"
      />
      <HeroScene>
        <Container className="grid items-end lg:min-h-[calc(100svh-4rem)] lg:grid-cols-12">
          <div className="relative z-10 pt-12 sm:pt-16 lg:col-span-7 lg:self-center lg:pt-10 lg:pb-24">
            <h1 id="hero-title">
              <span className="block enter-rise text-lg font-bold sm:text-xl">
                {name}
                <span className="font-normal text-muted">, {jobTitle}</span>
              </span>
              <span className="mt-5 block enter-rise font-display text-hero [animation-delay:0.1s]">
                {headline}
              </span>
            </h1>
            <p className="mt-6 max-w-[34rem] enter-rise text-lg text-pretty [animation-delay:0.2s] lg:max-w-[27rem] xl:max-w-[34rem]">
              {intro}
            </p>
            <div className="mt-8 flex enter-rise flex-wrap items-center gap-3 [animation-delay:0.3s]">
              <ButtonLink href="/#projects">See my work</ButtonLink>
              <ButtonLink href="/#contact" variant="outline">
                Contact me
              </ButtonLink>
              <span className="flex">
                <a href={githubUrl} aria-label="GitHub" className={socialLink}>
                  <GitHubIcon />
                </a>
                <a href={linkedinUrl} aria-label="LinkedIn" className={socialLink}>
                  <LinkedInIcon />
                </a>
              </span>
            </div>
          </div>

          <div className="relative mx-auto mt-10 h-[27rem] w-full max-w-[26rem] sm:h-[34rem] sm:max-w-[32rem] lg:col-span-5 lg:mt-0 lg:h-[min(46rem,calc(100svh-6rem),58vw)] lg:max-w-none">
            <div
              data-depth="sun"
              className="absolute bottom-[12%] left-1/2 aspect-square h-[78%] -translate-x-1/2"
            >
              <div className="size-full enter-sun rounded-full bg-paper" />
            </div>
            <svg
              data-depth="strike"
              aria-hidden="true"
              viewBox="0 0 400 800"
              preserveAspectRatio="none"
              className="absolute inset-y-0 -left-[18%] h-full w-[136%] enter-strike"
            >
              <path
                d="M392 0L286 196L322 214L196 402L238 424L96 640L132 660L8 800L104 654L66 634L204 432L160 408L288 224L250 204Z"
                className="fill-flame"
              />
            </svg>
            <div data-depth="figure" className="absolute inset-0">
              <Image
                src="/images/aryan-crossed-arms.webp"
                alt={`Anime-style drawing of ${name} with crossed arms, wearing glasses and a black overshirt`}
                width={1000}
                height={1678}
                preload
                fetchPriority="high"
                sizes="(min-width: 1024px) 36vw, (min-width: 640px) 28rem, 22rem"
                className="absolute top-0 left-1/2 h-[118%] w-auto max-w-none -translate-x-1/2 enter-figure"
              />
            </div>
          </div>
        </Container>
      </HeroScene>
    </section>
  );
}
