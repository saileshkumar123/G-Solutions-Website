import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';
import styles from './StepFlow.module.css';

/** A short sequence shown as "A → B → C"; wraps on narrow screens. */
export function StepFlow({ steps }: { steps: string[] }) {
  return (
    <ol className={styles.flow}>
      {steps.map((step, index) => (
        <Reveal as="li" key={step} index={index} variant="scaleIn" className={styles.step}>
          <span className={styles.label}>{step}</span>
          {index < steps.length - 1 && <ArrowRight size={20} aria-hidden="true" />}
        </Reveal>
      ))}
    </ol>
  );
}
