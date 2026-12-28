import { ArrowRight } from 'lucide-react';
import * as m from 'motion/react-m';
import { Link } from 'react-router';
import { WhatsAppIcon } from '../components/BrandIcons';
import { Button } from '../components/Button';
import { CheckList } from '../components/CheckList';
import { CtaBand } from '../components/CtaBand';
import { Photo } from '../components/Photo';
import { Reveal } from '../components/Reveal';
import { Section, SectionHeading } from '../components/Section';
import { Split } from '../components/Split';
import { StepFlow } from '../components/StepFlow';
import { whatsappUrl } from '../config/contact';
import { services } from '../data/services';
import { usePageMeta } from '../hooks/usePageMeta';
import styles from './HomePage.module.css';

const reasons = [
  'Pharmacy-focused academic understanding',
  'Personalized student guidance',
  'Professional document formatting',
  'Transparent service quotations',
  'Online and offline consultation',
  'Confidential customer document handling',
  'Quality review before delivery',
  'Ethical and responsible academic support',
];

const audiences = [
  'Diploma in Pharmacy students',
  'Bachelor of Pharmacy students',
  'Master of Pharmacy students',
  'Pharm.D students',
  'Research scholars',
  'Academic professionals',
  'Educational institutions',
];

const promises = [
  { power: 1, word: 'Guide', text: 'Providing the right academic direction.' },
  { power: 2, word: 'Growth', text: 'Encouraging knowledge, skills and research development.' },
  { power: 3, word: 'Goal', text: 'Helping customers move towards their academic objectives.' },
];

export function HomePage() {
  usePageMeta(
    'Academic & Research Solutions',
    'G³ SOLUTIONS supports pharmacy students and researchers with academic project guidance, research and publication support, scientific documentation, educational resources and printing.',
  );

  return (
    <>
      <Hero />

      <Section>
        <Split image="welcome">
          <h2>Guiding Knowledge. Supporting Research. Building Growth.</h2>
          <p>
            G³ SOLUTIONS is an academic and research support company initially specializing in Pharmacy and
            Healthcare education.
          </p>
          <p>
            We understand the challenges students face during academic projects, research preparation, thesis
            documentation, journal submissions and educational presentations. Our services are designed to make
            these processes more organized, understandable and professionally presented.
          </p>
          <p>
            From choosing a research direction to preparing your final academic documentation, we provide
            guidance at every appropriate stage.
          </p>
          <Button to="/about" variant="outline">
            About G³ SOLUTIONS
          </Button>
        </Split>
      </Section>

      <Section tone="paper">
        <SectionHeading title="Our Core Services" />
        <ul className={styles.services}>
          {services.map(({ slug, title, summary, linkLabel, to, image }, index) => (
            <Reveal as="li" key={slug} index={index % 3} className={styles.service}>
              <Link to={to}>
                <div className={styles.servicePhoto}>
                  <Photo name={image} sizes="(min-width: 980px) 580px, (min-width: 640px) 46vw, 92vw" />
                </div>
                <div className={styles.serviceBody}>
                  <h3>{title}</h3>
                  <p>{summary}</p>
                  <span className={styles.serviceLink}>
                    {linkLabel} <ArrowRight size={18} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section>
        <div className={styles.whyAndWho}>
          <Reveal>
            <h2>Why Choose G³ SOLUTIONS?</h2>
            <div className={styles.whyList}>
              <CheckList items={reasons} columns={2} />
            </div>
            <Button to="/why-choose-us" variant="outline">
              What makes us different
            </Button>
          </Reveal>
          <Reveal index={1} className={styles.who}>
            <h2>Who We Serve</h2>
            <ul>
              {audiences.map((audience) => (
                <li key={audience}>{audience}</li>
              ))}
            </ul>
            <Link to="/departments">
              Departments we serve <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading title="Our Working Approach">
          <p>
            Every customer receives a clear service scope, estimated timeline and quotation before work begins.
          </p>
        </SectionHeading>
        <StepFlow steps={['Understand', 'Plan', 'Guide', 'Review', 'Deliver']} />
      </Section>

      <Section tone="navy">
        <SectionHeading title="Our Brand Promise" />
        <ul className={styles.promises}>
          {promises.map(({ power, word, text }, index) => (
            <Reveal as="li" key={word} index={index}>
              <span className={styles.power} aria-hidden="true">
                G<sup>{power}</sup>
              </span>
              <h3>{word}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <CtaBand />
    </>
  );
}

function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.heroGrid}`}>
        <div>
          <h1>
            Your Academic Journey. <span>Our Professional Guidance.</span>
          </h1>
          <p>
            Your trusted partner for academic guidance, pharmaceutical project support, research assistance,
            scientific documentation and educational services.
          </p>
          <p>
            We help students, researchers and academic professionals transform their ideas into well-organized
            academic and research outcomes.
          </p>
          <div className={styles.heroActions}>
            <Button to="/contact">Get a Free Consultation</Button>
            <Button to="/services" variant="outlineLight">
              Explore Our Services
            </Button>
            <Button href={whatsappUrl()} variant="outlineLight">
              <WhatsAppIcon size={18} /> WhatsApp Us
            </Button>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <m.div
            className={styles.heroPhoto}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <Photo name="hero" sizes="(min-width: 980px) 640px, 120vw" priority />
          </m.div>
          {/* The crescent from the G³ logo, swinging into place around the photo. */}
          <m.svg
            className={styles.crescent}
            viewBox="0 0 512 500"
            aria-hidden="true"
            initial={{ opacity: 0, rotate: 70 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ duration: 1.3, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <defs>
              <linearGradient id="crescent-gold" x1="0.7" y1="0" x2="0.3" y2="1">
                <stop offset="0" stopColor="#8a6417" />
                <stop offset="0.45" stopColor="#e0bd6b" />
                <stop offset="1" stopColor="#bd9135" />
              </linearGradient>
            </defs>
            <path d="M330 12A246 246 0 1 0 482 345A236 236 0 1 1 330 12Z" fill="url(#crescent-gold)" />
          </m.svg>
        </div>
      </div>
    </section>
  );
}
