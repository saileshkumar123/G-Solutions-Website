import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { Reveal } from './Reveal';
import styles from './Section.module.css';

interface SectionProps {
  children: ReactNode;
  tone?: 'white' | 'paper' | 'navy';
  id?: string;
}

export function Section({ children, tone = 'white', id }: SectionProps) {
  return (
    <section id={id} className={cx(styles.section, styles[tone])}>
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
    <Reveal className={styles.heading}>
      <h2>{title}</h2>
      {children && <div className={styles.intro}>{children}</div>}
    </Reveal>
  );
}
