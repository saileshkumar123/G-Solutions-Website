import { ArrowRight } from 'lucide-react';
import { cx } from '../lib/cx';
import { Reveal } from './Reveal';
import styles from './StepFlow.module.css';

/** Connected horizontal step cards on wide screens; vertical stepper on mobile. */
export function StepFlow({ steps }: { steps: string[] }) {
  const compact = steps.length <= 5;
  return (
    <ol className={cx(styles.flow, compact && styles.five)}>
      {steps.map((step, index) => (
        <Reveal as="li" key={step} index={index % 4} variant="scaleIn" className={styles.step}>
          <div className={styles.card}>
            <div className={styles.top}>
              <span className={styles.num}>{String(index + 1).padStart(2, '0')}</span>
              {index < steps.length - 1 && (
                <ArrowRight size={16} className={styles.arrow} aria-hidden="true" />
              )}
            </div>
            <span className={styles.label}>{step}</span>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
