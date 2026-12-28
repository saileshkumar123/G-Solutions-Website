import type { Variants } from 'motion/react';
import * as m from 'motion/react-m';
import { Fragment } from 'react';
import { ease, revealViewport, staggerChildren } from '../lib/motion';
import styles from './TextReveal.module.css';

const line = staggerChildren(0.025);

const word: Variants = {
  hidden: { opacity: 0, y: '0.45em', rotate: 2 },
  visible: { opacity: 1, y: 0, rotate: 0, transition: { duration: 0.42, ease } },
};

interface TextRevealProps {
  as: 'h1' | 'h2';
  text: string;
  /** Second part of the heading, shown in gold. For navy backgrounds. */
  accent?: string;
}

/** Heading whose words rise into place one after another. */
export function TextReveal({ as, text, accent }: TextRevealProps) {
  const Tag = m[as];
  return (
    <Tag variants={line} initial="hidden" whileInView="visible" viewport={revealViewport}>
      <Words text={text} />
      {accent && (
        <>
          {' '}
          <span className={styles.accent}>
            <Words text={accent} />
          </span>
        </>
      )}
    </Tag>
  );
}

/** Real spaces stay between the words, so the heading still wraps, copies and reads as normal text. */
function Words({ text }: { text: string }) {
  return text.split(' ').map((part, index) => (
    <Fragment key={index}>
      {index > 0 && ' '}
      <m.span variants={word} className={styles.word}>
        {part}
      </m.span>
    </Fragment>
  ));
}
