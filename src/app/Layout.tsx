import { AnimatePresence, domAnimation, LazyMotion, MotionConfig } from 'motion/react';
import * as m from 'motion/react-m';
import { Suspense, useEffect, useRef } from 'react';
import { useLocation, useOutlet } from 'react-router';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { WhatsAppFloat } from '../components/WhatsAppFloat';
import { duration } from '../lib/motion';
import styles from './Layout.module.css';
import { PageArrival } from './PageArrival';

export function Layout() {
  const { pathname } = useLocation();
  const outlet = useOutlet();
  const hasLoaded = useRef(false);

  useEffect(() => {
    hasLoaded.current = true;
  }, []);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a href="#main" className={styles.skipLink}>
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className={styles.main}>
          {/* `initial={false}` belongs on the wrapper only. On AnimatePresence it would also
              switch off every entrance animation inside the first page. */}
          <AnimatePresence mode="wait">
            <m.div
              key={pathname}
              initial={hasLoaded.current && { opacity: 0 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: duration.fast }}
            >
              <Suspense fallback={<PageLoading />}>
                <PageArrival />
                {outlet}
              </Suspense>
            </m.div>
          </AnimatePresence>
        </main>
        <Footer />
        <WhatsAppFloat />
      </MotionConfig>
    </LazyMotion>
  );
}

function PageLoading() {
  return (
    <div className={styles.loading} role="status">
      <span className={styles.spinner} aria-hidden="true" />
      Loading page…
    </div>
  );
}
