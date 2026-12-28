import { getImage, type ImageName } from '../data/images';
import { cx } from '../lib/cx';
import styles from './Photo.module.css';

interface PhotoProps {
  name: ImageName;
  sizes: string;
  className?: string;
  /** Set for images visible on first paint; everything else loads lazily. */
  priority?: boolean;
}

export function Photo({ name, sizes, className, priority = false }: PhotoProps) {
  const image = getImage(name);
  return (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={sizes}
      alt={image.alt}
      width={1024}
      height={768}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      className={cx(styles.photo, className)}
    />
  );
}
