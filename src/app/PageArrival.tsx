import { useIsPresent } from 'motion/react';
import { useEffect, useLayoutEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router';

/** Scroll positions by history entry, so Back returns to where the visitor was. */
const savedPositions = new Map<string, number>();
let isFirstPage = true;

// The browser restores scroll for reloads. Between pages it would scroll the outgoing page
// during its fade and compete with the position set below, so it is turned off once loaded.
window.addEventListener('load', () => (history.scrollRestoration = 'manual'));
window.addEventListener('pagehide', () => (history.scrollRestoration = 'auto'));

/**
 * Sets scroll position and focus when a page appears. Rendered beside the lazy page inside
 * the same Suspense boundary, so it runs only once that page's content is in the DOM.
 */
export function PageArrival() {
  const { key, hash } = useLocation();
  const navigationType = useNavigationType();
  // False while this page fades out; the location then already belongs to the next page.
  const isPresent = useIsPresent();

  useLayoutEffect(() => {
    if (!isPresent) return;
    const saved = navigationType === 'POP' ? savedPositions.get(key) : undefined;
    const target = hash ? document.getElementById(hash.slice(1)) : null;

    if (saved !== undefined) window.scrollTo({ top: saved, behavior: 'instant' });
    else if (target) target.scrollIntoView({ behavior: 'instant' });
    else if (!isFirstPage) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [key, hash, navigationType, isPresent]);

  useEffect(() => {
    if (isFirstPage) {
      isFirstPage = false;
      return;
    }
    document.getElementById('main')?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!isPresent) return;
    const save = () => savedPositions.set(key, window.scrollY);
    window.addEventListener('scroll', save, { passive: true });
    return () => window.removeEventListener('scroll', save);
  }, [key, isPresent]);

  return null;
}
