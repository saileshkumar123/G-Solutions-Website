import type { ReactNode } from 'react';
import styles from './LegalText.module.css';
import { Reveal } from './Reveal';
import { Section } from './Section';

/** Readable column for policy pages. */
export function LegalText({ children }: { children: ReactNode }) {
  return (
    <Section tone="paper">
      <Reveal className={styles.text}>{children}</Reveal>
    </Section>
  );
}
