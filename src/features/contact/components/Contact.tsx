import { PlayInView } from "@/components/motion/PlayInView";
import { Container } from "@/components/ui/Container";
import { ArrowIcon, GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { GateScene } from "./GateScene";

type ContactProps = {
  heading: { title: string; label: string; japanese: string };
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  /** The link to the resume only shows when there is a file. */
  resumeUrl: string | null;
};

const linkStyle =
  "inline-flex min-h-12 items-center gap-2.5 rounded-full border border-paper/30 bg-ink/60 px-6 font-bold transition-colors hover:border-paper hover:bg-paper hover:text-ink";

/** The end of the journey: a gate in the water in front of the setting sun. */
export function Contact({ heading, email, githubUrl, linkedinUrl, resumeUrl }: ContactProps) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative flex min-h-svh flex-col overflow-clip bg-linear-to-b from-navy via-[#2a1430] via-55% to-ink"
    >
      <Container className="relative z-10 pt-32 text-center md:pt-36">
        <p className="flex items-center justify-center gap-3 text-lg">
          <span aria-hidden="true" className="size-3 rounded-full bg-vermilion" />
          {heading.label}
          <span lang="ja" className="font-japanese opacity-75">
            {heading.japanese}
          </span>
        </p>
        <h2
          id="contact-title"
          className="mx-auto mt-5 max-w-[14ch] font-display text-title tracking-[-0.02em]"
        >
          {heading.title}
        </h2>
        <a
          href={`mailto:${email}`}
          className="mt-9 inline-flex min-h-14 max-w-full items-center gap-3 rounded-full bg-paper px-6 text-[clamp(1rem,4.4vw,1.375rem)] font-bold text-ink transition-colors hover:bg-vermilion sm:px-9"
        >
          {email}
          <ArrowIcon className="size-5 shrink-0" />
        </a>
        <ul className="mt-4 flex flex-wrap justify-center gap-3">
          <li>
            <a href={githubUrl} className={linkStyle}>
              <GitHubIcon className="size-5" />
              GitHub
            </a>
          </li>
          <li>
            <a href={linkedinUrl} className={linkStyle}>
              <LinkedInIcon className="size-5" />
              LinkedIn
            </a>
          </li>
          {resumeUrl ? (
            <li>
              <a href={resumeUrl} download className={linkStyle}>
                Resume (PDF)
              </a>
            </li>
          ) : null}
        </ul>
      </Container>
      <PlayInView className="relative mt-auto">
        <GateScene />
      </PlayInView>
    </section>
  );
}
