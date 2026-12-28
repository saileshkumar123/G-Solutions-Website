import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router';
import emblem from '../assets/emblem.webp';
import { contact, mailtoUrl, whatsappUrl } from '../config/contact';
import { companyNav, footerQuickLinks, legalNav, type NavItem } from '../data/navigation';
import { services } from '../data/services';
import { InstagramIcon, WhatsAppIcon } from './BrandIcons';
import styles from './Footer.module.css';
import { Reveal } from './Reveal';

const LAUNCH_YEAR = 2027;
const copyrightYear = Math.max(LAUNCH_YEAR, new Date().getFullYear());

// Project support has no page of its own, so it links to its section on the services page.
const serviceLinks: NavItem[] = services.map(({ slug, title, to }) => ({
  label: title,
  to: slug === 'academic-project-support' ? `/services#${slug}` : to,
}));

function LinkColumn({ title, links }: { title: string; links: NavItem[] }) {
  return (
    <nav aria-label={title}>
      <h2>{title}</h2>
      <ul>
        {links.map(({ label, to }) => (
          <li key={label}>
            <Link to={to}>{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <Reveal className={styles.brand}>
          <img src={emblem} alt="" width={84} height={70} loading="lazy" />
          <strong>{contact.company}</strong>
          <span className={styles.tagline}>{contact.tagline}</span>
          <p>
            {contact.business}
            <br />
            {contact.motto}
          </p>
        </Reveal>

        <Reveal index={1}>
          <LinkColumn title="Quick Links" links={[...footerQuickLinks, ...companyNav]} />
        </Reveal>
        <Reveal index={2}>
          <LinkColumn title="Our Services" links={serviceLinks} />
        </Reveal>

        <Reveal index={3}>
          <h2>Contact</h2>
          <ul className={styles.contactList}>
            <li>
              <a href={contact.phoneHref} className={styles.contactItem}>
                <Phone size={16} aria-hidden="true" />
                <span>{contact.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href={mailtoUrl()} className={styles.contactItem}>
                <Mail size={16} aria-hidden="true" />
                <span>{contact.email}</span>
              </a>
            </li>
            <li className={styles.contactItem}>
              <MapPin size={16} aria-hidden="true" />
              <span>{contact.location}</span>
            </li>
          </ul>
          <div className={styles.social}>
            <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <WhatsAppIcon />
            </a>
          </div>
        </Reveal>
      </div>

      <div className={`container ${styles.legal}`}>
        <p>
          © {copyrightYear} {contact.company}. All Rights Reserved.
        </p>
        <ul>
          {legalNav.map(({ label, to }) => (
            <li key={to}>
              <Link to={to}>{label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
