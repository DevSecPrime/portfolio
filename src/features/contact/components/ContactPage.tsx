import { Container } from "@/components/ui/Container";
import { ContactAside } from "./ContactAside";
import { ContactForm } from "./ContactForm";
import { ContactScene } from "./ContactScene";

type ContactPageProps = {
  name: string;
  jobTitle: string;
  location: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl: string | null;
};

export function ContactPage({
  name,
  jobTitle,
  location,
  email,
  githubUrl,
  linkedinUrl,
  resumeUrl,
}: ContactPageProps) {
  return (
    <ContactScene>
      <Container className="relative z-10">
        <header className="max-w-4xl border-b border-paper/10 pb-10 md:pb-12">
          <p data-contact-intro className="text-xs font-bold tracking-[0.2em] text-water uppercase">
            Contact
          </p>
          <h1
            data-contact-intro
            className="mt-4 font-display text-[clamp(2.35rem,1.4rem+4vw,4.25rem)] leading-[1.05] text-balance text-paper"
          >
            Have a system to build?
            <span className="mt-2 block text-paper neon-text">Let&apos;s talk.</span>
          </h1>
          <p data-contact-intro className="mt-6 max-w-[46ch] text-lg text-pretty text-muted">
            Send your name, email, and what you need. I read every inquiry and reply when we are a
            good fit.
          </p>
          <ul
            data-contact-intro
            className="mt-8 flex flex-wrap gap-3 text-sm font-bold tracking-wide text-paper/90 uppercase"
          >
            <li className="border border-paper/20 bg-ink/50 px-3 py-2 backdrop-blur-sm">
              {jobTitle}
            </li>
            <li className="border border-paper/20 bg-ink/50 px-3 py-2 backdrop-blur-sm">
              {location}
            </li>
            <li className="border border-paper/20 bg-ink/50 px-3 py-2 backdrop-blur-sm">
              Node.js · TypeScript
            </li>
          </ul>
        </header>

        <div className="mt-10 grid items-start gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-x-10 xl:gap-x-14">
          <section
            aria-labelledby="contact-form-heading"
            className="min-w-0 lg:col-span-7 lg:row-start-1"
          >
            <h2 id="contact-form-heading" className="sr-only">
              Message form
            </h2>
            <div className="relative overflow-hidden border-2 border-paper/15 bg-ink-raised/75 p-6 shadow-[0_24px_80px_rgb(0_0_0/0.45)] backdrop-blur-md sm:p-8 lg:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-energy to-transparent opacity-80"
              />
              <ContactForm ownerEmail={email} />
            </div>
          </section>

          <div className="min-w-0 lg:sticky lg:top-28 lg:col-span-5 lg:row-start-1">
            <ContactAside
              name={name}
              email={email}
              githubUrl={githubUrl}
              linkedinUrl={linkedinUrl}
              resumeUrl={resumeUrl}
            />
          </div>
        </div>
      </Container>
    </ContactScene>
  );
}
