import * as m from 'motion/react-m';
import type { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Position in a group; each step delays the reveal slightly. */
  index?: number;
  as?: 'div' | 'li';
}

export function Reveal({ children, className, index = 0, as = 'div' }: RevealProps) {
  const Tag = m[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.6, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
