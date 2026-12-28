import * as m from 'motion/react-m';
import type { ReactNode } from 'react';
import { duration, ease, type RevealVariant, revealVariants, revealViewport } from '../lib/motion';

interface RevealProps {
  children: ReactNode;
  className?: string | undefined;
  /** Position in a group; each step delays the reveal slightly. */
  index?: number;
  as?: 'div' | 'li';
  variant?: RevealVariant;
}

/** Reveals its content once, when it scrolls into view. */
export function Reveal({ children, className, index = 0, as = 'div', variant = 'fadeUp' }: RevealProps) {
  const Tag = m[as];
  return (
    <Tag
      className={className}
      variants={revealVariants[variant]}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      transition={{ duration: duration.base, delay: index * 0.07, ease }}
    >
      {children}
    </Tag>
  );
}
