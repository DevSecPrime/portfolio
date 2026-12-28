import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="py-4">
      <Container>
        <p>{site.name}</p>
      </Container>
    </footer>
  );
}
