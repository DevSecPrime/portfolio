import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { waitForFirstScreen } from "./pageLoading";

function setPage(fonts: Promise<unknown>[], images: Promise<void>[]) {
  Object.defineProperty(document, "fonts", {
    configurable: true,
    value: fonts.map((loading) => ({ load: () => loading })),
  });
  document.body.innerHTML = `<main>${images.map(() => "<img alt=''>").join("")}<img alt="" loading="lazy"></main>`;
  document.querySelectorAll("img").forEach((image, index) => {
    image.decode = () =>
      images[index] ?? Promise.reject(new Error("Lazy images are not waited for"));
  });
}

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

it("reports each finished file and ends at 1", async () => {
  setPage([Promise.resolve()], [Promise.resolve(), Promise.resolve()]);
  const shares: number[] = [];

  await waitForFirstScreen((share) => shares.push(share));

  expect(shares).toEqual([0.25, 0.5, 0.75, 1]);
});

it("counts failed files as finished and marks the broken picture", async () => {
  setPage([Promise.reject(new Error("font"))], [Promise.reject(new Error("image"))]);
  const onProgress = vi.fn();

  await waitForFirstScreen(onProgress);

  expect(onProgress).toHaveBeenLastCalledWith(1);
  expect(document.querySelector("img")?.dataset.failed).toBe("");
});

it("stops waiting after the time limit without claiming to be complete", async () => {
  setPage([], [new Promise(() => {})]);
  const onProgress = vi.fn();

  const ready = waitForFirstScreen(onProgress);
  await vi.advanceTimersByTimeAsync(4000);
  await ready;

  expect(onProgress).toHaveBeenLastCalledWith(0.5);
});
