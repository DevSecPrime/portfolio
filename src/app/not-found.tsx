import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Container className="py-24 md:py-36">
      <h1 className="font-display text-title">Page not found</h1>
      <p className="mt-5 mb-8 text-lg text-muted">This page doesn’t exist or has moved.</p>
      <ButtonLink href="/">Go to the home page</ButtonLink>
    </Container>
  );
}
