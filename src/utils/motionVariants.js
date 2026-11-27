/**
 * Reusable Framer Motion animation variants
 * 
 * Linear-inspired: fast, subtle, predictable motion.
 * All variants respect prefers-reduced-motion via the
 * useReducedMotion hook in consuming components.
 */

/** Fade in from below - for content appearing on screen */
export const fadeInUp = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -4 },
  transition: { duration: 0.2, ease: [0.25, 0.1, 0.25, 1] },
};

/** Fade in only - for subtle content reveals */
export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.15, ease: "easeOut" },
};

/** Slide in from right - for workspace/panel opening */
export const slideInRight = {
  initial: { opacity: 0, x: 12 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -8 },
  transition: { duration: 0.2, ease: [0.25, 0.1, 0.25, 1] },
};

/** Scale up subtly - for cards and selection states */
export const scaleIn = {
  initial: { opacity: 0, scale: 0.97 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.97 },
  transition: { duration: 0.15, ease: "easeOut" },
};

/** Stagger children - for grid/list items appearing in sequence */
export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.02,
    },
  },
};

/** Individual stagger child item */
export const staggerItem = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.2, ease: [0.25, 0.1, 0.25, 1] },
};

/** Reduced motion variants - instant transitions */
export const reducedMotion = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0 },
};
