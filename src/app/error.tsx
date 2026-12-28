"use client";

import { Container } from "@/components/ui/Container";

export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <Container className="py-24 md:py-36">
      <h1 className="font-display text-title">Something went wrong</h1>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-8 min-h-12 border-2 border-paper bg-paper px-6 font-bold text-ink hover:border-flame hover:bg-flame"
      >
        Try again
      </button>
    </Container>
  );
}
