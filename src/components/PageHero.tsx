import type { ReactNode } from 'react';
import type { ImageName } from '../data/images';
import { cx } from '../lib/cx';
import { duration, ease, revealVariants } from '../lib/motion';
import { Backdrop } from './Backdrop';
import styles from './PageHero.module.css';
import { Parallax } from './Parallax';
import { Photo } from './Photo';

interface PageHeroProps {
  title: string;
  eyebrow?: string;
  lead?: string;
  image?: ImageName;
  children?: ReactNode;
}

export function PageHero({ title, eyebrow, lead, image, children }: PageHeroProps) {
  return (
    <section className={cx(styles.hero, image && styles.withImage)}>
      <Backdrop />
      <div className={cx('container', styles.inner)}>
        <div className={styles.copy}>
          {eyebrow && (
            <div className={styles.eyebrow}>
              <span>{eyebrow}</span>
            </div>
          )}
          <h1>{title}</h1>
          {lead && <p className={styles.lead}>{lead}</p>}
          {children && <div className={styles.actions}>{children}</div>}
        </div>
      </div>
      {image && (
        <Parallax
          className={styles.media}
          variants={revealVariants.slideRight}
          initial="hidden"
          animate="visible"
          transition={{ duration: duration.slow, ease }}
        >
          {/* Beside the text the photo is cropped to a tall shape, so it needs more than its own width. */}
          <Photo name={image} sizes="(min-width: 1600px) 46vw, (min-width: 900px) 46rem, 100vw" priority />
        </Parallax>
      )}
    </section>
  );
}
