import { useScroll } from 'motion/react';
import * as m from 'motion/react-m';
import { useRef } from 'react';
import { CtaBand } from '../components/CtaBand';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { usePageMeta } from '../hooks/usePageMeta';
import styles from './HowItWorksPage.module.css';

const steps = [
  { title: 'Contact Us', text: 'Submit your enquiry through our website, email or WhatsApp.' },
  {
    title: 'Discuss Requirements',
    text: 'Our team understands your academic level, subject, university guidelines and required service.',
  },
  {
    title: 'Receive a Quotation',
    text: 'We provide service details, pricing and estimated delivery time.',
  },
  { title: 'Confirm Your Order', text: 'After your approval, the work is scheduled and assigned.' },
  {
    title: 'Service Execution',
    text: 'Our team performs the agreed academic guidance, editing, formatting or documentation work.',
  },
  { title: 'Quality Review', text: 'The completed work is checked against the agreed requirements.' },
  {
    title: 'Delivery',
    text: 'The final digital or printed material is delivered according to the agreed terms.',
  },
];

export default function HowItWorksPage() {
  usePageMeta(
    'How It Works',
    'Seven clear steps from your first enquiry to delivery: discussion, quotation, confirmation, execution, quality review and delivery.',
  );

  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 65%', 'end 65%'],
  });

  return (
    <>
      <PageHero
        eyebrow="How It Works"
        title="Simple, Transparent and Organized"
        lead="Seven clear steps from your first enquiry to final delivery."
        image="how-it-works"
      />
      <Section tone="paper">
        <div ref={timelineRef} className={styles.timeline}>
          <m.div className={styles.progress} style={{ scaleY: scrollYProgress }} aria-hidden="true" />
          <ol className={styles.steps}>
            {steps.map(({ title, text }, index) => (
              <Reveal as="li" key={title} variant="slideLeft" className={styles.step}>
                <span className={styles.number}>{index + 1}</span>
                <div className={styles.card}>
                  <span className={styles.stepLabel}>Step {String(index + 1).padStart(2, '0')}</span>
                  <h2>{title}</h2>
                  <p>{text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
