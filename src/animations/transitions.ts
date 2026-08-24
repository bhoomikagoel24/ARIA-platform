/**
 * Viewport/transition presets consumed alongside variants.ts.
 * Keeping "when a scroll reveal triggers" in one place prevents each
 * section from picking a different, inconsistent threshold.
 */

export const scrollRevealViewport = {
  once: true,
  amount: 0.2, // element must be 20% visible before it animates in
};

export const hoverLift = {
  whileHover: { y: -2 },
  transition: { duration: 0.18, ease: "easeOut" },
};

export const pageTransition = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.24 },
};
