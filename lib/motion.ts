import type { Variants, Transition } from "motion/react";

export const EASE_PREMIUM: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const transitionFadeUp: Transition = {
  duration: 0.8,
  ease: EASE_PREMIUM,
};

export const fadeUp: Variants = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
};

export const fadeUpSmall: Variants = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
};

export const fadeIn: Variants = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
};

export const scaleIn: Variants = {
  initial: { opacity: 0, scale: 0.95 },
  whileInView: { opacity: 1, scale: 1 },
};

export const slideInLeft: Variants = {
  initial: { opacity: 0, x: -30 },
  whileInView: { opacity: 1, x: 0 },
};

export const slideInRight: Variants = {
  initial: { opacity: 0, x: 30 },
  whileInView: { opacity: 1, x: 0 },
};

export const staggerContainer: Variants = {
  initial: { transition: { staggerChildren: 0.1, staggerDirection: -1 } },
  whileInView: { transition: { delayChildren: 0.1, staggerChildren: 0.1, staggerDirection: 1 } },
};

export const viewportOnce = { once: true } as const;
export const viewportOnceMargin = (margin: string) => ({ once: true, margin } as const);
