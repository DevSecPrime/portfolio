"use client";

export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <>
      <h1>Something went wrong</h1>
      <button type="button" onClick={() => retry()}>
        Try again
      </button>
    </>
  );
}
