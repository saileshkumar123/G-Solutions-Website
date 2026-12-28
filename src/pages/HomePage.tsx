import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { Button } from '../components/Button';
import { CheckList } from '../components/CheckList';
import { CtaBand } from '../components/CtaBand';
import { Photo } from '../components/Photo';
import { Reveal } from '../components/Reveal';
import { Section, SectionHeading } from '../components/Section';
import { Split } from '../components/Split';
import { StepFlow } from '../components/StepFlow';
import { services } from '../data/services';
import { usePageMeta } from '../hooks/usePageMeta';
import { HomeHero } from './HomeHero';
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

// On wide screens the first two services share a row and the other three share the next one.
const FEATURED_PHOTO_SIZES = '(min-width: 1360px) 39.5rem, (min-width: 640px) 47vw, 92vw';
const PHOTO_SIZES = '(min-width: 1360px) 26rem, (min-width: 980px) 31vw, (min-width: 640px) 47vw, 92vw';

export function HomePage() {
  usePageMeta(
    'Academic & Research Solutions',
    'G³ SOLUTIONS supports pharmacy students and researchers with academic project guidance, research and publication support, scientific documentation, educational resources and printing.',
  );

  return (
    <>
      <HomeHero />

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
        <SectionHeading title="Our Core Services">
          <p>
            Organized guidance, scientific documentation, educational resources and printing tailored for students
            and researchers.
          </p>
        </SectionHeading>
        <ul className={styles.services}>
          {services.map(({ slug, title, summary, linkLabel, to, image }, index) => (
            <Reveal as="li" key={slug} index={index % 3} className={styles.service}>
              <Link to={to}>
                <div className={styles.servicePhoto}>
                  <Photo name={image} sizes={index < 2 ? FEATURED_PHOTO_SIZES : PHOTO_SIZES} />
                </div>
                <div className={styles.serviceBody}>
                  <span className={styles.serviceIndex}>{String(index + 1).padStart(2, '0')}</span>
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
          <Reveal variant="slideLeft">
            <h2>Why Choose G³ SOLUTIONS?</h2>
            <div className={styles.whyList}>
              <CheckList items={reasons} columns={2} />
            </div>
            <Button to="/why-choose-us" variant="outline">
              What makes us different
            </Button>
          </Reveal>
          <Reveal index={1} variant="slideRight" className={styles.who}>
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
            <Reveal as="li" key={word} index={index * 2} variant="scaleIn">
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
