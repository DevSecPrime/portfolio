import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";

type ContactTeaserProps = {
  email: string;
};

export function ContactTeaser({ email }: ContactTeaserProps) {
  return (
    <Section
      id="contact"
      title="Have a system to build?"
      accent="energy"
      mark="結"
      className="smoke-still [&_h2]:neon-text"
    >
      <p className="mt-5 max-w-[42ch] text-lg text-muted">
        Open the contact page to send your name, email, subject, and message. You can also reach me
        at{" "}
        <a href={`mailto:${email}`} className="font-bold text-paper hover:text-energy">
          {email}
        </a>
        .
      </p>
      <div className="mt-8 enter-rise [animation-delay:0.15s]">
        <ButtonLink href="/contact">Open contact form</ButtonLink>
      </div>
    </Section>
  );
}
