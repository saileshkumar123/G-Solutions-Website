import { useReducedMotion, useScroll, useTransform } from 'motion/react';
import * as m from 'motion/react-m';
import type { ComponentProps } from 'react';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { SMALL_SCREEN_QUERY } from '../lib/motion';

interface ParallaxProps extends Omit<ComponentProps<typeof m.div>, 'style'> {
  /** Pixels moved by the time the first 800px of the page have scrolled past. */
  distance?: number;
}

/** Lets a hero visual trail slightly behind the scroll. For content at the top of a page. */
export function Parallax({ distance = 70, ...props }: ParallaxProps) {
  // MotionConfig does not cover values driven by scroll, so reduced motion is checked here.
  const reducedMotion = useReducedMotion();
  const isSmallScreen = useMediaQuery(SMALL_SCREEN_QUERY);
  const travel = reducedMotion || isSmallScreen ? 0 : distance;
  const { scrollY } = useScroll();
  const y = useTransform(() => Math.min(Math.max(scrollY.get() / 800, 0), 1) * travel);

  return <m.div {...props} style={{ y }} />;
}
