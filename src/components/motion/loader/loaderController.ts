import { LOADER_LEAVE_MS } from "./constants";

export type LoaderPhase = "idle" | "active" | "leaving";
export type LoaderMode = "initial" | "nav";

export type LoaderSnapshot = {
  phase: LoaderPhase;
  mode: LoaderMode | null;
  glyph: string;
  progress: number;
  visible: boolean;
};

type Listener = (snapshot: LoaderSnapshot) => void;

const idleSnapshot = (): LoaderSnapshot => ({
  phase: "idle",
  mode: null,
  glyph: "始",
  progress: 0,
  visible: false,
});

let snapshot: LoaderSnapshot = idleSnapshot();
const listeners = new Set<Listener>();
const initialListeners = new Set<() => void>();
let navGeneration = 0;
let initialComplete = false;

function setInitialComplete() {
  if (initialComplete) return;
  initialComplete = true;
  initialListeners.forEach((listener) => listener());
}
let cancelActiveScroll: (() => void) | null = null;
let leaveTimer: ReturnType<typeof setTimeout> | 0 = 0;

function emit() {
  listeners.forEach((listener) => listener(snapshot));
}

function setSnapshot(partial: Partial<LoaderSnapshot>) {
  snapshot = { ...snapshot, ...partial };
  emit();
}

export function subscribeLoader(listener: Listener): () => void {
  listeners.add(listener);
  listener(snapshot);
  return () => listeners.delete(listener);
}

export function subscribeInitialComplete(listener: () => void): () => void {
  if (initialComplete) listener();
  initialListeners.add(listener);
  return () => initialListeners.delete(listener);
}

export function getLoaderSnapshot(): LoaderSnapshot {
  return snapshot;
}

export function isInitialLoadComplete(): boolean {
  return initialComplete;
}

/** When there is no initial cover (no JavaScript or the fallback timer already ran). */
export function markInitialLoadComplete() {
  setInitialComplete();
}

export function registerScrollCancel(cancel: () => void) {
  cancelActiveScroll = cancel;
}

export function clearLeaveTimer() {
  if (leaveTimer) {
    clearTimeout(leaveTimer);
    leaveTimer = 0;
  }
}

/** True when the visitor is already on this section and the address would not change. */
export function shouldSkipSectionNav(
  sectionId: string,
  hash: string,
  currentSectionId: string | null,
): boolean {
  if (!hash || hash === "#") return false;
  const targetId = hash.startsWith("#") ? hash.slice(1) : hash;
  return targetId === sectionId && currentSectionId === sectionId;
}

export function beginInitial(glyph: string) {
  clearLeaveTimer();
  setSnapshot({
    phase: "active",
    mode: "initial",
    glyph,
    progress: 0,
    visible: true,
  });
}

export function setLoaderProgress(progress: number) {
  if (snapshot.phase !== "active") return;
  const clamped = Math.max(snapshot.progress, Math.min(1, progress));
  setSnapshot({ progress: clamped });
}

export function finishInitial(canAnimateLeave: boolean, onDone: () => void) {
  if (snapshot.mode !== "initial" || snapshot.phase !== "active") return;
  setLoaderProgress(1);
  // Other transitions may start while the initial cover is leaving.
  setInitialComplete();
  if (!canAnimateLeave) {
    delete document.documentElement.dataset.loading;
    setSnapshot(idleSnapshot());
    onDone();
    return;
  }
  document.documentElement.dataset.loading = "leaving";
  setSnapshot({ phase: "leaving", progress: 1 });
  clearLeaveTimer();
  leaveTimer = setTimeout(() => {
    delete document.documentElement.dataset.loading;
    setSnapshot(idleSnapshot());
    onDone();
    leaveTimer = 0;
  }, LOADER_LEAVE_MS);
}

export function beginNav(glyph: string): number {
  clearLeaveTimer();
  cancelActiveScroll?.();
  navGeneration += 1;
  document.documentElement.dataset.navTransition = "";
  setSnapshot({
    phase: "active",
    mode: "nav",
    glyph,
    progress: 0,
    visible: true,
  });
  return navGeneration;
}

export function finishNav(canAnimateLeave: boolean, generation: number, onDone?: () => void) {
  if (generation !== navGeneration) return;
  if (snapshot.mode !== "nav") return;
  setLoaderProgress(1);

  const complete = () => {
    if (generation !== navGeneration) return;
    delete document.documentElement.dataset.navTransition;
    setSnapshot(idleSnapshot());
    onDone?.();
  };

  if (!canAnimateLeave) {
    complete();
    return;
  }

  document.documentElement.dataset.navTransition = "leaving";
  setSnapshot({ phase: "leaving", progress: 1 });
  clearLeaveTimer();
  leaveTimer = setTimeout(() => {
    complete();
    leaveTimer = 0;
  }, LOADER_LEAVE_MS);
}

export function cancelNavGeneration(generation: number) {
  if (generation !== navGeneration) return;
  delete document.documentElement.dataset.navTransition;
  setSnapshot(idleSnapshot());
}

/** Resets controller state between unit tests. */
export function resetLoaderController() {
  clearLeaveTimer();
  navGeneration = 0;
  initialComplete = false;
  initialListeners.clear();
  cancelActiveScroll = null;
  delete document.documentElement.dataset.navTransition;
  delete document.documentElement.dataset.loading;
  snapshot = idleSnapshot();
  emit();
}
