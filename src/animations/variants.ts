import type { Variants } from "framer-motion";

/**
 * Shared motion variants. Sections import these instead of writing
 * one-off animation objects, so every "reveal" across the site moves
 * with the same distance, curve and duration (Module 7: motion must
 * be consistent, not decorative).
 */

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0.16, 1, 0.3, 1] },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.36 } },
};

/** Parent wrapper — children with fadeUp/fadeIn stagger in sequence */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
};

/** Used by architecture nodes moving from idle -> running -> completed */
export const nodeStatusScale: Variants = {
  idle: { scale: 1, opacity: 0.6 },
  running: { scale: 1.04, opacity: 1 },
  completed: { scale: 1, opacity: 1 },
  waiting: { scale: 1, opacity: 0.5 },
  failed: { scale: 1, opacity: 1 },
  retrying: { scale: [1, 1.02, 1], opacity: 1, transition: { repeat: Infinity, duration: 1.2 } },
};

/** Data-packet travel along a connector path, driven by an SVG offsetPath */
export const packetTravel: Variants = {
  initial: { offsetDistance: "0%", opacity: 0 },
  animate: {
    offsetDistance: "100%",
    opacity: [0, 1, 1, 0],
    transition: { duration: 0.8, ease: "easeInOut" },
  },
};
