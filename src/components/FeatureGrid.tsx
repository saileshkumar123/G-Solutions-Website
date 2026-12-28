import type { LucideIcon } from 'lucide-react';
import { cx } from '../lib/cx';
import { Reveal } from './Reveal';
import styles from './FeatureGrid.module.css';

interface Feature {
  title: string;
  text: string;
  icon?: LucideIcon;
}

interface FeatureGridProps {
  features: Feature[];
  columns?: 3 | 4;
}

export function FeatureGrid({ features, columns = 3 }: FeatureGridProps) {
  return (
    <ul className={cx(styles.grid, columns === 4 && styles.four)}>
      {features.map(({ title, text, icon: Icon }, index) => (
        <Reveal as="li" key={title} index={index % columns} className={styles.feature}>
          {Icon && (
            <span className={styles.iconWrap} aria-hidden="true">
              <Icon size={22} strokeWidth={1.8} />
            </span>
          )}
          <h3>{title}</h3>
          <p>{text}</p>
        </Reveal>
      ))}
    </ul>
  );
}
