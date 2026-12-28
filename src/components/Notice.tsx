import { ShieldCheck } from 'lucide-react';
import type { ReactNode } from 'react';
import { Reveal } from './Reveal';
import styles from './Notice.module.css';

/** Highlights an integrity or scope statement. */
export function Notice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal className={styles.notice}>
      <ShieldCheck size={26} strokeWidth={1.7} aria-hidden="true" />
      <div>
        <h3>{title}</h3>
        <p>{children}</p>
      </div>
    </Reveal>
  );
}
