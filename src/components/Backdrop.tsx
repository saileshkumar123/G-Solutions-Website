import { CRESCENT_PATH, CRESCENT_VIEW_BOX } from '../lib/crescent';
import { cx } from '../lib/cx';
import styles from './Backdrop.module.css';

/**
 * Slow glow and drifting logo crescents behind a navy section. The section needs
 * `position: relative`, `overflow: hidden` and `isolation: isolate`.
 */
export function Backdrop() {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <div className={cx(styles.glow, styles.blue)} />
      <div className={cx(styles.glow, styles.gold)} />
      <Crescent className={styles.first} />
      <Crescent className={styles.second} />
      <Crescent className={styles.third} />
    </div>
  );
}

function Crescent({ className }: { className: string | undefined }) {
  return (
    <svg viewBox={CRESCENT_VIEW_BOX} className={cx(styles.crescent, className)}>
      <path d={CRESCENT_PATH} />
    </svg>
  );
}
