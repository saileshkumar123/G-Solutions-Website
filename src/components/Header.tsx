import { Menu, X } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router';
import emblem from '../assets/emblem.webp';
import { contact } from '../config/contact';
import { companyNav, primaryNav } from '../data/navigation';
import { cx } from '../lib/cx';
import { Button } from './Button';
import styles from './Header.module.css';

const linkClass = ({ isActive }: { isActive: boolean }) => cx(styles.link, isActive && styles.active);

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      toggleRef.current?.focus();
    };
    // The menu only exists on small screens; close it if the window grows.
    const desktop = window.matchMedia('(min-width: 1080px)');
    const onResize = () => desktop.matches && setMenuOpen(false);

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onResize);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onResize);
    };
  }, [menuOpen]);

  return (
    <header className={styles.header}>
      <div className={cx('container', styles.bar)}>
        <Link to="/" className={styles.brand} onClick={closeMenu} aria-label={`${contact.company} home`}>
          <img src={emblem} alt="" width={62} height={52} />
          <span>
            <strong>{contact.company}</strong>
            <small>Guide • Growth • Goal</small>
          </span>
        </Link>

        <nav className={styles.desktopNav} aria-label="Main">
          {primaryNav.map(({ label, to }) => (
            <NavLink key={to} to={to} end={to === '/'} className={linkClass}>
              {label}
            </NavLink>
          ))}
          <Button to="/contact" variant="navy">
            Get a Free Consultation
          </Button>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className={styles.toggle}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <m.nav
            id="mobile-menu"
            aria-label="Main"
            className={styles.mobileNav}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
          >
            {[...primaryNav, ...companyNav].map(({ label, to }) => (
              <NavLink key={to} to={to} end={to === '/'} className={linkClass} onClick={closeMenu}>
                {label}
              </NavLink>
            ))}
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
