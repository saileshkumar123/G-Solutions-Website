import { useReducedMotion, useScroll, useTransform } from 'motion/react';
import * as m from 'motion/react-m';
import type { ComponentProps } from 'react';
import { isSmallScreen } from '../lib/motion';

interface ParallaxProps extends Omit<ComponentProps<typeof m.div>, 'style'> {
  /** Pixels moved by the time the first 800px of the page have scrolled past. */
  distance?: number;
}

/** Lets a hero visual trail slightly behind the scroll. For content at the top of a page. */
export function Parallax({ distance = 70, ...props }: ParallaxProps) {
  // MotionConfig does not cover values driven by scroll, so reduced motion is checked here.
  const isStill = useReducedMotion() || isSmallScreen;
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, distance]);

  return <m.div {...props} {...(!isStill && { style: { y } })} />;
}
