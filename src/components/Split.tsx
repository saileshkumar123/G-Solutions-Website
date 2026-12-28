import type { ReactNode } from 'react';
import type { ImageName } from '../data/images';
import { cx } from '../lib/cx';
import { Photo } from './Photo';
import { Reveal } from './Reveal';
import styles from './Split.module.css';

interface SplitProps {
  image: ImageName;
  children: ReactNode;
  /** Places the photo on the left on wide screens. */
  imageFirst?: boolean;
}

/** Text beside a photo; stacks on small screens. */
export function Split({ image, children, imageFirst = false }: SplitProps) {
  return (
    <div className={cx(styles.split, imageFirst && styles.imageFirst)}>
      <Reveal className={styles.content} variant={imageFirst ? 'slideRight' : 'slideLeft'}>
        {children}
      </Reveal>
      <Reveal className={styles.media} index={1} variant="scaleIn">
        <Photo name={image} sizes="(min-width: 1360px) 37.5rem, (min-width: 900px) 46vw, 92vw" />
      </Reveal>
    </div>
  );
}
