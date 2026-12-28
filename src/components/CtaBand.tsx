import { ArrowRight } from 'lucide-react';
import { whatsappUrl } from '../config/contact';
import { WhatsAppIcon } from './BrandIcons';
import { Button } from './Button';
import { Reveal } from './Reveal';
import styles from './CtaBand.module.css';

interface CtaBandProps {
  title?: string;
  text?: string;
  label?: string;
  /** Preselects this service in the enquiry form. */
  service?: string;
}

export function CtaBand({
  title = 'Have an Academic or Research Requirement?',
  text = 'Let’s discuss your requirements and identify the right support for your academic journey.',
  label = 'Contact Our Team',
  service,
}: CtaBandProps) {
  return (
    <section className={styles.band}>
      <div className={`container ${styles.inner}`}>
        <Reveal variant="slideLeft">
          <h2>{title}</h2>
          <p>{text}</p>
        </Reveal>
        <Reveal variant="slideRight" index={1} className={styles.actions}>
          <Button to={service ? `/contact?service=${service}` : '/contact'} variant="navy">
            {label} <ArrowRight size={18} aria-hidden="true" />
          </Button>
          <Button href={whatsappUrl()} variant="outline">
            <WhatsAppIcon size={18} /> WhatsApp Us
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
