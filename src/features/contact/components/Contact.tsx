import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { RestingLine } from "./RestingLine";

type ContactProps = {
  name: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  /** The download link is shown only when there is a public resume */
  resumeUrl: string | null;
};

const linkStyle =
  "inline-flex min-h-12 items-center gap-3 border-2 border-paper/60 px-5 font-bold transition-colors hover:border-paper hover:bg-paper hover:text-ink";

export function Contact({ name, email, githubUrl, linkedinUrl, resumeUrl }: ContactProps) {
  return (
    <Section
      id="contact"
      title="Have a system to build? Let’s talk."
      accent="water"
      mark="結"
      className="overflow-clip! smoke-still pb-0! [&_h2]:max-w-[13ch]"
    >
      <div className="grid items-end gap-x-10 lg:grid-cols-12">
        <div className="mt-10 pb-6 lg:col-span-7 lg:self-start lg:pb-36">
          <a
            href={`mailto:${email}`}
            className="inline-block text-[clamp(1.2rem,5.4vw,2.5rem)] leading-tight font-bold hover:text-accent"
          >
            {email}
            <RestingLine />
          </a>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={githubUrl} className={linkStyle}>
              <GitHubIcon className="size-5" />
              GitHub
            </a>
            <a href={linkedinUrl} className={linkStyle}>
              <LinkedInIcon className="size-5" />
              LinkedIn
            </a>
            {resumeUrl ? (
              <a href={resumeUrl} download className={linkStyle}>
                Download resume
              </a>
            ) : null}
          </div>
        </div>
        <div className="relative mx-auto h-80 w-full max-w-sm sm:h-[26rem] lg:col-span-5 lg:-mt-40 lg:h-[36rem] lg:max-w-none">
          <div className="absolute bottom-0 left-1/2 aspect-[2/1] h-[45%] -translate-x-1/2 rounded-t-full bg-paper lg:h-[50%]" />
          <Image
            src="/images/aryan-navy-jacket.webp"
            alt={`Anime-style drawing of ${name} smiling, in a navy jacket`}
            width={1200}
            height={1629}
            sizes="(min-width: 1024px) 30rem, 20rem"
            className="absolute top-0 left-1/2 h-[118%] w-auto max-w-none -translate-x-1/2"
          />
        </div>
      </div>
    </Section>
  );
}
