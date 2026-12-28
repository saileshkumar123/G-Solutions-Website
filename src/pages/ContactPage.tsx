import { Clock, Mail, MapPin, Phone, Video } from 'lucide-react';
import { useSearchParams } from 'react-router';
import { InstagramIcon, WhatsAppIcon } from '../components/BrandIcons';
import { EnquiryForm } from '../components/EnquiryForm';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { contact, mailtoUrl, whatsappUrl } from '../config/contact';
import { usePageMeta } from '../hooks/usePageMeta';
import styles from './ContactPage.module.css';

export default function ContactPage() {
  usePageMeta(
    'Contact Us',
    'Contact G³ SOLUTIONS by WhatsApp, phone or email, or send an enquiry about your project, research or documentation need.',
  );
  const [searchParams] = useSearchParams();

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let’s Discuss Your Academic Requirements"
        lead="Have a project idea, research requirement or documentation need? Our team is ready to understand your requirements and guide you towards the appropriate service."
        image="contact"
      />

      <Section tone="paper">
        <div className={styles.grid}>
          <Reveal variant="slideLeft" className={styles.details}>
            <h2>Contact Information</h2>
            <dl>
              <div>
                <dt>
                  <Phone size={20} aria-hidden="true" /> Phone
                </dt>
                <dd>
                  <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
                </dd>
              </div>
              <div>
                <dt>
                  <WhatsAppIcon /> WhatsApp
                </dt>
                <dd>
                  <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                    {contact.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt>
                  <Mail size={20} aria-hidden="true" /> Email
                </dt>
                <dd>
                  <a href={mailtoUrl()}>{contact.email}</a>
                  <a href={`mailto:${contact.secondaryEmail}`}>{contact.secondaryEmail}</a>
                </dd>
              </div>
              <div>
                <dt>
                  <InstagramIcon /> Instagram
                </dt>
                <dd>
                  <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">
                    {contact.instagramHandle}
                  </a>
                </dd>
              </div>
              <div>
                <dt>
                  <MapPin size={20} aria-hidden="true" /> Location
                </dt>
                <dd>{contact.location}</dd>
              </div>
              <div>
                <dt>
                  <Clock size={20} aria-hidden="true" /> Working Hours
                </dt>
                <dd>{contact.hours}</dd>
              </div>
              <div>
                <dt>
                  <Video size={20} aria-hidden="true" /> Consultation
                </dt>
                <dd>{contact.consultation}</dd>
              </div>
            </dl>
          </Reveal>

          <Reveal index={1} variant="slideRight" className={styles.enquiry}>
            <div className={styles.enquiryCard}>
              <h2>Enquiry Form</h2>
              <p className={styles.enquiryIntro}>
                Fill in your details below and choose WhatsApp or email to send your requirement directly to our
                team.
              </p>
              <EnquiryForm initialService={searchParams.get('service')} />
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
