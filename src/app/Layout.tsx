import { AnimatePresence, domAnimation, LazyMotion, MotionConfig } from 'motion/react';
import * as m from 'motion/react-m';
import { Suspense } from 'react';
import { useLocation, useOutlet } from 'react-router';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { WhatsAppFloat } from '../components/WhatsAppFloat';
import styles from './Layout.module.css';
import { PageArrival } from './PageArrival';

export function Layout() {
  const { pathname } = useLocation();
  const outlet = useOutlet();

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a href="#main" className={styles.skipLink}>
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className={styles.main}>
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={pathname}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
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
