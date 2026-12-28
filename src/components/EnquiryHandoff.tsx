import * as m from 'motion/react-m';
import { useEffect, useRef, useState } from 'react';
import { contact } from '../config/contact';
import { type EnquiryValues, enquiryUrl, formatEnquiry } from '../lib/enquiry';
import { duration, ease, revealVariants } from '../lib/motion';
import { Button } from './Button';
import styles from './EnquiryHandoff.module.css';

interface EnquiryHandoffProps {
  values: EnquiryValues;
  onEdit: () => void;
}

/**
 * Shown once WhatsApp or email has been opened. The site cannot see whether the visitor
 * pressed send, so this explains the last step instead of claiming the enquiry arrived.
 */
export function EnquiryHandoff({ values, onEdit }: EnquiryHandoffProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [copyStatus, setCopyStatus] = useState('');
  const usesWhatsApp = values.channel === 'whatsapp';
  const app = usesWhatsApp ? 'WhatsApp' : 'your email app';

  useEffect(() => headingRef.current?.focus(), []);

  async function copyText() {
    try {
      await navigator.clipboard.writeText(formatEnquiry(values));
      setCopyStatus(`Copied. Paste it into a message to ${contact.phoneDisplay} or ${contact.email}.`);
    } catch {
      setCopyStatus('Your browser blocked copying. Use WhatsApp or email above instead.');
    }
  }

  return (
    <m.div
      className={styles.panel}
      variants={revealVariants.fadeUp}
      initial="hidden"
      animate="visible"
      transition={{ duration: duration.base, ease }}
    >
      <h3 ref={headingRef} tabIndex={-1}>
        Press send in {app} to finish
      </h3>
      <p>
        Thank you for contacting {contact.company}. Your enquiry is filled in and ready in {app}. Once you send it,
        our team will review your requirements and contact you using the details provided.
      </p>
      {values.file && (
        <p className={styles.attachment}>
          Remember to attach <strong>{values.file.name}</strong> before sending.
        </p>
      )}
      <div className={styles.actions}>
        <Button href={enquiryUrl('whatsapp', values)} variant={usesWhatsApp ? 'whatsapp' : 'outline'}>
          {usesWhatsApp ? 'Open WhatsApp again' : 'Use WhatsApp instead'}
        </Button>
        <Button href={enquiryUrl('email', values)} variant={usesWhatsApp ? 'outline' : 'navy'}>
          {usesWhatsApp ? 'Use email instead' : 'Open email again'}
        </Button>
      </div>
      <div className={styles.secondary}>
        <button type="button" onClick={copyText}>
          Copy enquiry text
        </button>
        <button type="button" onClick={onEdit}>
          Edit enquiry
        </button>
      </div>
      <p role="status">{copyStatus}</p>
    </m.div>
  );
}
