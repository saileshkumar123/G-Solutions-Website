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
  { title: 'Integrity', text: 'We maintain honesty and ethical responsibility in every service.' },
  { title: 'Quality', text: 'We focus on accuracy, presentation and continuous improvement.' },
  { title: 'Knowledge', text: 'We encourage learning, research and scientific understanding.' },
  { title: 'Transparency', text: 'We maintain clear pricing, timelines and service commitments.' },
  {
    title: 'Customer Commitment',
    text: 'We understand individual requirements and provide suitable support.',
  },
  {
    title: 'Growth',
    text: 'We believe education and research create opportunities for personal and professional development.',
  },
];

export default function AboutPage() {
  usePageMeta(
    'About Us',
    'G³ SOLUTIONS is an academic and research solutions company supporting students, researchers and educational professionals, with an initial focus on Pharmacy and Healthcare.',
  );

  return (
    <>
      <PageHero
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
          <Reveal variant="slideLeft">
            <h2>Our Vision</h2>
            <p className={styles.vision}>
              To become a recognized and trusted academic and research solutions brand in India, supporting
              educational excellence, scientific learning and research development across multiple academic
              disciplines.
            </p>
          </Reveal>
          <Reveal index={1} variant="slideRight">
            <h2>Our Mission</h2>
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
        <SectionHeading title="Our Philosophy">
          <p>
            GUIDE – GROWTH – GOAL is more than our company name. It represents the principles behind our services.
          </p>
          <p>
            We believe every academic journey begins with the right guidance, develops through continuous growth
            and progresses towards a meaningful goal.
          </p>
        </SectionHeading>
      </Section>

      <CtaBand />
    </>
  );
}
