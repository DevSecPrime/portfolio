import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-ink-line bg-ink py-8 text-muted">
      <Container>
        <p>
          {site.fullName}, {site.jobTitle}
        </p>
      </Container>
    </footer>
  );
}
