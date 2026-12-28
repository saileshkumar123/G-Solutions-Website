import { type RefObject, useLayoutEffect, useState } from 'react';
import { useLocation } from 'react-router';
import styles from './Header.module.css';

interface Position {
  left: number;
  top: number;
  width: number;
}

/**
 * Gold line that glides to the active link. It is measured and moved with a transform, which
 * avoids loading Motion's larger layout-animation bundle for one line.
 */
export function NavIndicator({ navRef }: { navRef: RefObject<HTMLElement | null> }) {
  const { pathname } = useLocation();
  const [position, setPosition] = useState<Position | null>(null);

  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const measure = () => {
      const link = nav.querySelector<HTMLElement>('a[aria-current="page"]');
      // No width means the desktop menu is hidden on this screen size.
      setPosition(
        link?.offsetWidth
          ? { left: link.offsetLeft, top: link.offsetTop + link.offsetHeight, width: link.offsetWidth }
          : null,
      );
    };
    measure();
    // Also covers the web font arriving, which changes the width of every link.
    const observer = new ResizeObserver(measure);
    observer.observe(nav);
    return () => observer.disconnect();
  }, [navRef, pathname]);

  if (!position) return null;
  const { left, top, width } = position;
  return (
    <span
      className={styles.indicator}
      style={{ transform: `translate(${left}px, ${top}px) scaleX(${width})` }}
      aria-hidden="true"
    />
  );
}
