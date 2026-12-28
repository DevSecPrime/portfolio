import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { navigation } from "@/content/site";

export function Header() {
  return (
    <header className="py-4">
      <Container>
        <nav aria-label="Main">
          <ul className="flex flex-wrap gap-4">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
