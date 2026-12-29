import Image from "next/image";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";

type ContactAsideProps = {
  name: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl: string | null;
};

const tileClass =
  "group/tile relative flex min-h-[3.25rem] flex-1 items-center gap-3 overflow-hidden border border-paper/20 bg-ink/55 px-4 py-3 font-bold backdrop-blur-sm transition duration-300 hover:border-accent hover:bg-ink-raised/90 hover:neon-box";

export function ContactAside({
  name,
  email,
  githubUrl,
  linkedinUrl,
  resumeUrl,
}: ContactAsideProps) {
  return (
    <aside className="flex flex-col gap-6 lg:gap-8">
      <PortraitFrame name={name} />

      <nav aria-label="Direct contact links" className="flex flex-col gap-3">
        <a
          href={`mailto:${email}`}
          className="group/email relative block overflow-hidden border-2 border-energy/35 bg-linear-to-br from-energy/15 to-ink-raised/80 p-5 backdrop-blur-sm transition duration-300 hover:border-energy hover:neon-box"
        >
          <span className="text-xs font-bold tracking-[0.18em] text-energy uppercase">Email</span>
          <span className="mt-2 block font-display text-lg break-all text-paper sm:text-xl">
            {email}
          </span>
          <span className="mt-3 inline-block text-sm text-muted transition group-hover/email:text-paper">
            Open in your mail app →
          </span>
        </a>

        <div className="grid gap-3 sm:grid-cols-2">
          <a href={githubUrl} className={tileClass}>
            <GitHubIcon className="size-5 shrink-0" />
            GitHub
          </a>
          <a href={linkedinUrl} className={tileClass}>
            <LinkedInIcon className="size-5 shrink-0" />
            LinkedIn
          </a>
        </div>

        {resumeUrl ? (
          <a href={resumeUrl} download className={tileClass}>
            Download resume
          </a>
        ) : null}
      </nav>
    </aside>
  );
}

function PortraitFrame({ name }: { name: string }) {
  return (
    <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 bg-linear-to-tr from-water/25 via-transparent to-energy/25 blur-2xl"
      />
      <div className="relative aspect-[4/5] overflow-hidden border-2 border-paper/20 bg-ink-raised/60 [clip-path:polygon(0_0,100%_0,100%_calc(100%-2.5rem),calc(100%-2.5rem)_100%,0_100%)]">
        <svg
          aria-hidden="true"
          viewBox="0 0 400 200"
          className="absolute bottom-0 left-1/2 h-[48%] w-full -translate-x-1/2 overflow-visible fill-none stroke-water neon-art"
        >
          <path d="M16 200A184 184 0 0 1 384 200" className="stroke-3" />
          <path d="M2 200A198 198 0 0 1 398 200" strokeDasharray="2 12" className="stroke-6" />
        </svg>
        <div className="absolute bottom-0 left-1/2 aspect-[2/1] h-[38%] w-[86%] -translate-x-1/2 rounded-t-full bg-paper/95" />
        <Image
          src="/images/aryan-navy-jacket.webp"
          alt={`Anime-style drawing of ${name} smiling, in a navy jacket`}
          width={1200}
          height={1629}
          priority
          sizes="(min-width: 1024px) 22vw, min(100vw, 22rem)"
          className="absolute top-0 left-1/2 h-[105%] w-auto max-w-none -translate-x-1/2 object-cover object-top"
        />
      </div>
    </div>
  );
}
