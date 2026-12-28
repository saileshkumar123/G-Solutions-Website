import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Backdrop } from './Backdrop';
import { Reveal } from './Reveal';
import styles from './Section.module.css';
import { TextReveal } from './TextReveal';

interface SectionProps {
  children: ReactNode;
  tone?: 'white' | 'paper' | 'navy';
  id?: string;
}

export function Section({ children, tone = 'white', id }: SectionProps) {
  return (
    <section id={id} className={cx(styles.section, styles[tone])}>
      {tone === 'navy' && <Backdrop />}
      <div className="container">{children}</div>
    </section>
  );
}

interface SectionHeadingProps {
  title: string;
  children?: ReactNode;
}

export function SectionHeading({ title, children }: SectionHeadingProps) {
  return (
    <div className={styles.heading}>
      <TextReveal as="h2" text={title} />
      {children && (
        <Reveal index={2} className={styles.intro}>
          {children}
        </Reveal>
      )}
    </div>
  );
}
