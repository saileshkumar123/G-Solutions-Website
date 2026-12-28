import type { ReactNode } from 'react';
import type { ImageName } from '../data/images';
import { cx } from '../lib/cx';
import { duration, ease, revealVariants } from '../lib/motion';
import { Backdrop } from './Backdrop';
import styles from './PageHero.module.css';
import { Parallax } from './Parallax';
import { Photo } from './Photo';
import { Reveal } from './Reveal';
import { TextReveal } from './TextReveal';

interface PageHeroProps {
  title: string;
  lead?: string;
  image?: ImageName;
  children?: ReactNode;
}

export function PageHero({ title, lead, image, children }: PageHeroProps) {
  return (
    <section className={cx(styles.hero, image && styles.withImage)}>
      <Backdrop />
      <div className={cx('container', styles.inner)}>
        <div className={styles.copy}>
          <TextReveal as="h1" text={title} />
          {lead && (
            <Reveal index={3}>
              <p>{lead}</p>
            </Reveal>
          )}
          {children && (
            <Reveal index={5} className={styles.actions}>
              {children}
            </Reveal>
          )}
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
          <Photo name={image} sizes="(min-width: 900px) 46vw, 100vw" priority />
        </Parallax>
      )}
    </section>
  );
}
