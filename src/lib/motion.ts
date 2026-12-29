import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * The shared rules for when things may move. Use them with `gsap.matchMedia()`, which also undoes the
 * animation when a rule stops matching, for example when a visitor turns on reduced motion.
 *
 * Do not use ScrollTrigger's `once`: a trigger that removes itself while others are still being measured crashes
 * the page when it opens at a section address. Animations already play only once by default.
 */
export const MOTION_ALLOWED = "(prefers-reduced-motion: no-preference)";
export const MOTION_DESKTOP = `${MOTION_ALLOWED} and (min-width: 1024px)`;
export const MOTION_MOUSE = `${MOTION_ALLOWED} and (hover: hover) and (pointer: fine)`;

/** ScrollTrigger: play on enter, reverse when leaving upward, play again when re-entering. */
export const SCROLL_TOGGLE = "play reverse play reverse" as const;

export { gsap, ScrollTrigger, useGSAP };
