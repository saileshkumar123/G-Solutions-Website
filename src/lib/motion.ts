import { stagger, type Variants } from 'motion/react';

/** Shared timing, so every animation on the site feels related. */
export const ease = [0.22, 1, 0.36, 1] as const;
export const duration = { fast: 0.18, base: 0.45, slow: 0.7 };

/** Phones get shorter movement and no parallax. */
export const SMALL_SCREEN_QUERY = '(max-width: 767px)';
const distance = window.matchMedia(SMALL_SCREEN_QUERY).matches ? 0.5 : 1;

/** Starts a reveal once the element is slightly inside the screen, and only once. */
export const revealViewport = { once: true, margin: '0px 0px -24px 0px' };

/** Every variant moves from `hidden` to `visible`. Slides are named after the side they enter from. */
export const revealVariants = {
  fadeUp: {
    hidden: { opacity: 0, y: 28 * distance },
    visible: { opacity: 1, y: 0 },
  },
  slideLeft: {
    hidden: { opacity: 0, x: -48 * distance },
    visible: { opacity: 1, x: 0 },
  },
  slideRight: {
    hidden: { opacity: 0, x: 48 * distance },
    visible: { opacity: 1, x: 0 },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.92 },
    visible: { opacity: 1, scale: 1 },
  },
} satisfies Record<string, Variants>;

export type RevealVariant = keyof typeof revealVariants;

/** Parent variant that reveals its children one after another. */
export function staggerChildren(interval: number, startDelay = 0): Variants {
  return {
    hidden: {},
    visible: { transition: { delayChildren: stagger(interval, { startDelay }) } },
  };
}
