import type { ReactNode } from 'react';
import styles from './LegalText.module.css';
import { Section } from './Section';

/** Readable column for policy pages. */
export function LegalText({ children }: { children: ReactNode }) {
  return (
    <Section>
      <div className={styles.text}>{children}</div>
    </Section>
  );
}
