import { ArrowRight, ChevronDown, Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, useMotionValueEvent, useScroll, type Variants } from 'motion/react';
import * as m from 'motion/react-m';
import { useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import emblem from '../assets/emblem.webp';
import { contact, whatsappUrl } from '../config/contact';
import { companyNav, primaryNav, type NavItem } from '../data/navigation';
import { services } from '../data/services';
import { cx } from '../lib/cx';
import { duration, revealVariants, staggerChildren } from '../lib/motion';
import { WhatsAppIcon } from './BrandIcons';
import { Button } from './Button';
import styles from './Header.module.css';

const menuItems = staggerChildren(0.03, 0.04);

const menu: Variants = {
  hidden: { opacity: 0, y: -10 },
  visible: { opacity: 1, y: 0, transition: { duration: duration.fast } },
};

const aboutSubNav: NavItem[] = [
  { label: 'About G³ SOLUTIONS', to: '/about' },
  ...companyNav,
  { label: 'Academic Integrity', to: '/academic-integrity' },
];

const servicesSubNav: NavItem[] = [
  { label: 'All Services', to: '/services' },
  ...services.map(({ slug, title, to }) => ({
    label: title,
    to: slug === 'academic-project-support' ? `/services#${slug}` : to,
  })),
];

const subMenus: Record<string, { label: string; items: NavItem[] }> = {
  '/about': { label: 'About submenu', items: aboutSubNav },
  '/services': { label: 'Services submenu', items: servicesSubNav },
};

const linkClass = ({ isActive }: { isActive: boolean }) => cx(styles.link, isActive && styles.active);

type DropdownState = { to: string; via: 'hover' | 'click' } | null;

export function Header() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownState>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | null>(null);
  const { scrollY } = useScroll();
  const menuId = useId();

  useMotionValueEvent(scrollY, 'change', (top) => setIsScrolled(top > 24));
  const closeMenu = () => setMenuOpen(false);

  // Close open menus on route navigation.
  useEffect(() => {
    setOpenDropdown(null);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!openDropdown) return;
    const onPointerDown = (event: globalThis.PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenDropdown(null);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [openDropdown]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      toggleRef.current?.focus();
    };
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

  const cancelClose = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setOpenDropdown(null), 130);
  };

  const isGroupActive = (to: string) => {
    if (primaryNav.some((item) => item.to === pathname)) return false;
    const group = subMenus[to];
    if (!group) return false;
    return group.items.some((item) => {
      const path = item.to.split('#')[0];
      return pathname === path;
    });
  };

  return (
    <header className={cx(styles.header, isScrolled && styles.scrolled)}>
      <div className={cx('container', styles.bar)}>
        <Link to="/" className={styles.brand} onClick={closeMenu} aria-label={`${contact.company} home`}>
          <img src={emblem} alt="" width={62} height={52} />
          <span>
            <strong>{contact.company}</strong>
            <small>Guide • Growth • Goal</small>
          </span>
        </Link>

        <nav ref={navRef} className={styles.desktopNav} aria-label="Main">
          {primaryNav.map(({ label, to }) => {
            const sub = subMenus[to];
            if (!sub) {
              return (
                <NavLink key={to} to={to} end={to === '/'} className={linkClass}>
                  {label}
                </NavLink>
              );
            }

            const isOpen = openDropdown?.to === to;
            const groupActive = isGroupActive(to);
            return (
              <div
                key={to}
                className={styles.navGroup}
                data-group-active={groupActive ? 'true' : undefined}
                onMouseEnter={() => {
                  cancelClose();
                  setOpenDropdown((current) =>
                    current?.to === to ? current : { to, via: 'hover' },
                  );
                }}
                onMouseLeave={() => {
                  if (openDropdown?.via === 'hover') scheduleClose();
                }}
              >
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    cx(styles.link, (isActive || groupActive) && styles.active)
                  }
                >
                  {label}
                </NavLink>
                <button
                  type="button"
                  className={cx(styles.dropdownToggle, isOpen && styles.dropdownToggleOpen)}
                  aria-label={sub.label}
                  aria-haspopup="menu"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setOpenDropdown((current) =>
                      current?.to === to && current.via === 'click'
                        ? null
                        : { to, via: 'click' },
                    )
                  }
                >
                  <ChevronDown size={15} aria-hidden="true" />
                </button>

                {isOpen && (
                  <div className={styles.dropdown} role="menu" aria-label={sub.label}>
                    {sub.items.map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        role="menuitem"
                        className={({ isActive }) =>
                          cx(styles.dropdownItem, isActive && !item.to.includes('#') && styles.dropdownActive)
                        }
                        onClick={() => setOpenDropdown(null)}
                      >
                        <span>{item.label}</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          <Button to="/contact" variant="navy">
            Get a Free Consultation
          </Button>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className={styles.toggle}
          aria-expanded={menuOpen}
          aria-controls={menuId}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Menu size={26} aria-hidden="true" />
          <X size={26} aria-hidden="true" />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <m.nav
            id={menuId}
            aria-label="Main"
            className={styles.mobileNav}
            variants={menu}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -10, transition: { duration: duration.fast } }}
          >
            <div className={styles.mobileActions}>
              <Button to="/contact" variant="navy">
                Get a Free Consultation <ArrowRight size={17} aria-hidden="true" />
              </Button>
              <Button href={whatsappUrl()} variant="whatsapp">
                <WhatsAppIcon size={18} color="currentColor" /> WhatsApp Us
              </Button>
            </div>

            <p className={styles.mobileGroupLabel}>Main Navigation</p>
            <m.ul variants={menuItems} className={styles.mobileList}>
              {primaryNav.map(({ label, to }) => (
                <m.li key={to} variants={revealVariants.slideLeft} transition={{ duration: 0.28 }}>
                  <NavLink to={to} end={to === '/'} className={linkClass} onClick={closeMenu}>
                    {label}
                  </NavLink>
                </m.li>
              ))}
            </m.ul>

            <p className={styles.mobileGroupLabel}>Explore &amp; Resources</p>
            <m.ul variants={menuItems} className={styles.mobileList}>
              {[
                ...companyNav,
                { label: 'Scientific Documentation', to: '/scientific-documentation' },
                { label: 'Educational Resources', to: '/educational-resources' },
                { label: 'Printing & Documentation', to: '/printing' },
                { label: 'Academic Integrity', to: '/academic-integrity' },
              ].map(({ label, to }) => (
                <m.li key={to} variants={revealVariants.slideLeft} transition={{ duration: 0.28 }}>
                  <NavLink to={to} className={linkClass} onClick={closeMenu}>
                    {label}
                  </NavLink>
                </m.li>
              ))}
            </m.ul>

            <div className={styles.mobileContact}>
              <a href={contact.phoneHref}>
                <Phone size={16} aria-hidden="true" /> {contact.phoneDisplay}
              </a>
              <span>{contact.location}</span>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
