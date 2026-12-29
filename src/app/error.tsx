"use client";

import { Container } from "@/components/ui/Container";

export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <Container className="py-40 md:py-52">
      <h1 className="font-display text-title">Something went wrong</h1>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-8 min-h-12 rounded-full bg-vermilion px-7 font-bold text-ink transition-colors hover:bg-paper"
      >
        Try again
      </button>
    </Container>
  );
}
