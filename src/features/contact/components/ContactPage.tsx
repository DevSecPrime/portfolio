import { Container } from "@/components/ui/Container";
import { ContactForm } from "./ContactForm";
import { ContactScene } from "./ContactScene";

type ContactPageProps = {
  jobTitle: string;
  location: string;
};

export function ContactPage({ jobTitle, location }: ContactPageProps) {
  return (
    <ContactScene>
      <Container className="relative z-10">
        <header className="mx-auto w-full max-w-3xl border-b border-paper/10 pb-8 text-center sm:pb-10 md:pb-12">
          <p data-contact-intro className="text-xs font-bold tracking-[0.2em] text-water uppercase">
            Contact
          </p>
          <h1
            data-contact-intro
            className="mt-4 font-display text-[clamp(1.85rem,1.2rem+5vw,4.25rem)] leading-[1.08] text-balance text-paper"
          >
            Have a system to build?
            <span className="mt-2 block text-paper neon-text">Let&apos;s talk.</span>
          </h1>
          <p
            data-contact-intro
            className="mt-5 text-base text-pretty text-muted sm:mt-6 sm:text-lg"
          >
            Send your name, email, and what you need. I read every inquiry and reply when we are a
            good fit.
          </p>
          <ul
            data-contact-intro
            className="mt-6 flex flex-col gap-2 sm:mt-8 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-3"
          >
            <li className="border border-paper/20 bg-ink/50 px-3 py-2 text-center text-xs font-bold tracking-wide text-paper/90 uppercase backdrop-blur-sm sm:text-sm">
              {jobTitle}
            </li>
            <li className="border border-paper/20 bg-ink/50 px-3 py-2 text-center text-xs font-bold tracking-wide text-paper/90 uppercase backdrop-blur-sm sm:text-sm">
              {location}
            </li>
            <li className="border border-paper/20 bg-ink/50 px-3 py-2 text-center text-xs font-bold tracking-wide text-paper/90 uppercase backdrop-blur-sm sm:text-sm">
              Node.js · TypeScript
            </li>
          </ul>
        </header>

        <section
          aria-labelledby="contact-form-heading"
          className="mx-auto mt-8 w-full max-w-2xl sm:mt-10 lg:mt-14 lg:max-w-3xl"
        >
          <h2 id="contact-form-heading" className="sr-only">
            Message form
          </h2>
          <div className="relative w-full overflow-hidden border-2 border-paper/15 bg-ink-raised/75 p-4 shadow-[0_12px_48px_rgb(0_0_0/0.35)] backdrop-blur-md sm:p-6 sm:shadow-[0_24px_80px_rgb(0_0_0/0.45)] md:p-8 lg:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-energy to-transparent opacity-80"
            />
            <ContactForm />
          </div>
        </section>
      </Container>
    </ContactScene>
  );
}
