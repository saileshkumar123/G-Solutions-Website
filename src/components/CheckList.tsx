import { Check, X } from 'lucide-react';
import { cx } from '../lib/cx';
import styles from './CheckList.module.css';

interface CheckListProps {
  items: string[];
  columns?: 1 | 2;
  /** `excluded` marks things we do not provide. */
  kind?: 'included' | 'excluded';
}

export function CheckList({ items, columns = 1, kind = 'included' }: CheckListProps) {
  const Icon = kind === 'included' ? Check : X;
  return (
    <ul className={cx(styles.list, columns === 2 && styles.twoColumns, styles[kind])}>
      {items.map((item) => (
        <li key={item}>
          <Icon size={18} strokeWidth={2.5} aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}
