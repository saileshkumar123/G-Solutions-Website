import type { ReactNode } from 'react';
import styles from './MessagePanel.module.css';

interface MessagePanelProps {
  title: string;
  text: string;
  children: ReactNode;
}

/**
 * Full-width message with actions, used for not-found and load-error states. Its entrance is
 * plain CSS because the error page renders outside LazyMotion, where Motion never runs.
 */
export function MessagePanel({ title, text, children }: MessagePanelProps) {
  return (
    <section className={`container ${styles.panel}`}>
      <h1>{title}</h1>
      <p>{text}</p>
      <div className={styles.actions}>{children}</div>
    </section>
  );
}
