import * as m from 'motion/react-m';
import type { ReactNode } from 'react';
import type { ImageName } from '../data/images';
import { cx } from '../lib/cx';
import { Photo } from './Photo';
import styles from './PageHero.module.css';

interface PageHeroProps {
  title: string;
  lead?: string;
  image?: ImageName;
  children?: ReactNode;
}

export function PageHero({ title, lead, image, children }: PageHeroProps) {
  return (
    <section className={cx(styles.hero, image && styles.withImage)}>
      <div className={cx('container', styles.inner)}>
        <div className={styles.copy}>
          <h1>{title}</h1>
          {lead && <p>{lead}</p>}
          {children && <div className={styles.actions}>{children}</div>}
        </div>
      </div>
      {image && (
        <m.div
          className={styles.media}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <Photo name={image} sizes="(min-width: 900px) 46vw, 100vw" priority />
        </m.div>
      )}
    </section>
  );
}
