import { BookOpen, HeartHandshake, Scale, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';
import { CheckList } from '../components/CheckList';
import { CtaBand } from '../components/CtaBand';
import { FeatureGrid } from '../components/FeatureGrid';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { Section, SectionHeading } from '../components/Section';
import { usePageMeta } from '../hooks/usePageMeta';
import styles from './AboutPage.module.css';

const mission = [
  'To provide accessible and professional academic support',
  'To encourage research understanding and scientific thinking',
  'To improve the quality of academic documentation',
  'To support students in developing research and presentation skills',
  'To build strong relationships with academic institutions and researchers',
  'To expand our services across different educational disciplines',
];

const values = [
  {
    icon: ShieldCheck,
    title: 'Integrity',
    text: 'We maintain honesty and ethical responsibility in every service.',
  },
  {
    icon: Sparkles,
    title: 'Quality',
    text: 'We focus on accuracy, presentation and continuous improvement.',
  },
  {
    icon: BookOpen,
    title: 'Knowledge',
    text: 'We encourage learning, research and scientific understanding.',
  },
  {
    icon: Scale,
    title: 'Transparency',
    text: 'We maintain clear pricing, timelines and service commitments.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer Commitment',
    text: 'We understand individual requirements and provide suitable support.',
  },
  {
    icon: TrendingUp,
    title: 'Growth',
    text: 'We believe education and research create opportunities for personal and professional development.',
  },
];

const pillars = [
  { power: 'G¹', title: 'Guide', text: 'Starting with the right academic direction.' },
  { power: 'G²', title: 'Growth', text: 'Developing through continuous learning and skill.' },
  { power: 'G³', title: 'Goal', text: 'Progressing towards a meaningful academic outcome.' },
];

export default function AboutPage() {
  usePageMeta(
    'About Us',
    'G³ SOLUTIONS is an academic and research solutions company supporting students, researchers and educational professionals, with an initial focus on Pharmacy and Healthcare.',
  );

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A Company Built Around Knowledge, Research and Growth"
        lead="G³ SOLUTIONS supports students, researchers and educational professionals through organized academic guidance and professional documentation services."
        image="about"
      />

      <Section>
        <SectionHeading title="About G³ SOLUTIONS">
          <p>
            We initially focus on Pharmacy and Healthcare education, offering services related to academic
            projects, research guidance, scientific documentation, educational resources and printing solutions.
          </p>
          <p>
            Our approach combines subject understanding, responsible academic support, professional presentation
            and customer-focused service.
          </p>
          <p>
            We aim to develop long-term relationships with students, researchers and educational institutions by
            delivering dependable and transparent services.
          </p>
        </SectionHeading>
      </Section>

      <Section tone="paper">
        <div className={styles.purpose}>
          <Reveal variant="slideLeft" className={styles.purposeCard}>
            <span className={styles.cardTag}>Our Vision</span>
            <h2>Direction &amp; Purpose</h2>
            <p className={styles.vision}>
              To become a recognized and trusted academic and research solutions brand in India, supporting
              educational excellence, scientific learning and research development across multiple academic
              disciplines.
            </p>
          </Reveal>
          <Reveal index={1} variant="slideRight" className={styles.purposeCard}>
            <span className={styles.cardTag}>Our Mission</span>
            <h2>What Drives Us</h2>
            <div className={styles.mission}>
              <CheckList items={mission} />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHeading title="Our Core Values" />
        <FeatureGrid features={values} />
      </Section>

      <Section tone="navy">
        <div className={styles.philosophy}>
          <SectionHeading title="Our Philosophy">
            <p>
              GUIDE – GROWTH – GOAL is more than our company name. It represents the principles behind our
              services.
            </p>
            <p>
              We believe every academic journey begins with the right guidance, develops through continuous growth
              and progresses towards a meaningful goal.
            </p>
          </SectionHeading>
          <ul className={styles.pillars}>
            {pillars.map(({ power, title, text }, index) => (
              <Reveal as="li" key={title} index={index} variant="scaleIn" className={styles.pillar}>
                <span className={styles.pillarPower}>{power}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
