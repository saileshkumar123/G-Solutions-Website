import { useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { cx } from '../lib/cx';
import styles from './TypedText.module.css';

const START_DELAY = 900;
const LETTER_DELAY = 38;

interface TypedTextProps {
  text: string;
  className?: string | undefined;
}

/**
 * Types a line once. Letters still to come are transparent rather than missing, so the line
 * keeps its final size and screen readers get the whole sentence straight away.
 */
export function TypedText({ text, className }: TypedTextProps) {
  const reducedMotion = useReducedMotion();
  const [typedCount, setTypedCount] = useState(0);
  const count = reducedMotion ? text.length : typedCount;
  const isDone = count >= text.length;

  useEffect(() => {
    if (isDone) return;
    const timer = setTimeout(
      () => setTypedCount((current) => current + 1),
      typedCount === 0 ? START_DELAY : LETTER_DELAY,
    );
    return () => clearTimeout(timer);
  }, [typedCount, isDone]);

  return (
    <p className={className}>
      <span className={cx(!isDone && styles.typing)}>{text.slice(0, count)}</span>
      <span className={styles.waiting}>{text.slice(count)}</span>
    </p>
  );
}
