import { whatsappUrl } from '../config/contact';
import { WhatsAppIcon } from './BrandIcons';
import styles from './WhatsAppFloat.module.css';

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.float}
      aria-label="Chat with us on WhatsApp"
    >
      <WhatsAppIcon size={32} color="currentColor" />
    </a>
  );
}
