import { Check, X } from 'lucide-react';
import type { Variants } from 'motion/react';
import * as m from 'motion/react-m';
import { cx } from '../lib/cx';
import { ease, revealViewport, staggerChildren } from '../lib/motion';
import styles from './CheckList.module.css';

const list = staggerChildren(0.05, 0.1);

const item: Variants = {
  hidden: { opacity: 0, x: -12 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease } },
};

const tick: Variants = {
  hidden: { scale: 0, rotate: -45 },
  visible: { scale: 1, rotate: 0, transition: { type: 'spring', stiffness: 380, damping: 18 } },
};

interface CheckListProps {
  items: string[];
  columns?: 1 | 2;
  /** `excluded` marks things we do not provide. */
  kind?: 'included' | 'excluded';
}

export function CheckList({ items, columns = 1, kind = 'included' }: CheckListProps) {
  const Icon = kind === 'included' ? Check : X;
  return (
    <m.ul
      className={cx(styles.list, columns === 2 && styles.twoColumns, styles[kind])}
      variants={list}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
    >
      {items.map((text) => (
        <m.li key={text} variants={item}>
          <m.span variants={tick} className={styles.tick}>
            <Icon size={18} strokeWidth={2.5} aria-hidden="true" />
          </m.span>
          {text}
        </m.li>
      ))}
    </m.ul>
  );
}
