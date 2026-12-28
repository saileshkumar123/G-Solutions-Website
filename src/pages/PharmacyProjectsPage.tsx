import { Button } from '../components/Button';
import { CheckList } from '../components/CheckList';
import { CtaBand } from '../components/CtaBand';
import { PageHero } from '../components/PageHero';
import { Photo } from '../components/Photo';
import { Reveal } from '../components/Reveal';
import { Section, SectionHeading } from '../components/Section';
import { Split } from '../components/Split';
import { StepFlow } from '../components/StepFlow';
import { usePageMeta } from '../hooks/usePageMeta';
import styles from './PharmacyProjectsPage.module.css';

const bpharmSupport = [
  'Project topic selection consultation',
  'Project proposal and synopsis formatting',
  'Literature search guidance',
  'Research methodology guidance',
  'Formulation development documentation',
  'Analytical research documentation',
  'Project report formatting',
  'Scientific presentation design',
  'Viva preparation guidance',
];

const specializations = [
  {
    name: 'Pharmaceutics',
    topics: [
      'Formulation development',
      'Dosage form evaluation',
      'Drug delivery systems',
      'Solubility enhancement research',
      'Preformulation studies',
    ],
  },
  {
    name: 'Pharmaceutical Analysis',
    topics: [
      'UV spectrophotometric methods',
      'FTIR analysis and interpretation guidance',
      'Analytical method development documentation',
      'Calibration and validation data presentation',
      'Pharmaceutical quality analysis',
    ],
  },
  {
    name: 'Pharmaceutical Chemistry',
    topics: [
      'Medicinal chemistry literature research',
      'Drug structure and activity research',
      'Chemical characterization documentation',
      'Drug-related analytical research',
    ],
  },
  {
    name: 'Pharmacology',
    topics: [
      'Pharmacological literature research',
      'Mechanism of action studies',
      'Preclinical research methodology education',
      'Pharmacological data presentation',
    ],
  },
  {
    name: 'Pharmacognosy',
    topics: [
      'Herbal drug research',
      'Phytochemical screening documentation',
      'Plant-based formulation research',
      'Literature-based pharmacognostic studies',
    ],
  },
];

const mpharmAreas = [
  'Pharmaceutics',
  'Pharmaceutical Analysis',
  'Pharmaceutical Chemistry',
  'Pharmacology',
  'Pharmacognosy',
  'Pharmacy Practice',
  'Regulatory Affairs',
];

const pharmdSupport = [
  'Clinical case presentation formatting',
  'Drug information resources',
  'Patient counselling educational materials',
  'Clinical research literature guidance',
  'Seminar and presentation design',
  'Academic report formatting',
];

const phdSupport = [
  'Research proposal formatting',
  'Literature organization',
  'Research manuscript editing',
  'Reference management',
  'Research data presentation',
  'Thesis formatting',
  'Publication submission assistance',
];

const process = [
  'Requirement discussion',
  'Academic level and subject identification',
  'Topic and scope consultation',
  'Research plan and timeline discussion',
  'Guidance and documentation support',
  'Review and correction',
  'Final formatting and delivery',
];

const SERVICE = 'academic-project-support';

export default function PharmacyProjectsPage() {
  usePageMeta(
    'Pharmacy Projects',
    'Pharmacy academic project guidance and documentation support for D.Pharm, B.Pharm, M.Pharm, Pharm.D and Ph.D. students.',
  );

  return (
    <>
      <PageHero
        eyebrow="Pharmacy Projects"
        title="Turn Your Research Ideas into Structured Academic Work"
        lead="Pharmacy-focused project guidance and documentation support for Diploma, Undergraduate, Postgraduate and Doctoral-level students."
        image="pharmacy-projects"
      >
        <Button to={`/contact?service=${SERVICE}`}>Request Project Consultation</Button>
      </PageHero>

      <Section>
        <SectionHeading title="Pharmacy Academic Projects & Research Guidance">
          <p>
            We understand the importance of selecting an appropriate research topic, understanding the
            methodology, organizing genuine experimental findings and presenting research professionally.
          </p>
          <p>
            Our objective is to guide students throughout their academic project journey while maintaining academic
            integrity and student ownership.
          </p>
        </SectionHeading>
      </Section>

      <Section tone="paper">
        <SectionHeading title="B.Pharm Project Support" />
        <CheckList items={bpharmSupport} columns={2} />
      </Section>

      <Section>
        <SectionHeading title="B.Pharm Research Specializations" />
        <ul className={styles.specializations}>
          {specializations.map(({ name, topics }, index) => (
            <Reveal as="li" key={name} index={index % 3} className={styles.specialization}>
              <h3>{name}</h3>
              <ul>
                {topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </Reveal>
          ))}
          <Reveal as="li" index={2} variant="scaleIn" className={styles.photoCell}>
            <Photo
              name="pharmacognosy"
              sizes="(min-width: 1360px) 26rem, (min-width: 980px) 31vw, (min-width: 640px) 46vw, 92vw"
            />
          </Reveal>
        </ul>
      </Section>

      <Section tone="paper">
        <div className={styles.levels}>
          <Reveal variant="slideLeft" className={styles.levelCard}>
            <h2>M.Pharm Project Support</h2>
            <p>Specialized academic and research guidance for postgraduate students.</p>
            <ul className={styles.areas}>
              {mpharmAreas.map((area, index) => (
                <Reveal as="li" key={area} index={index} variant="scaleIn">
                  {area}
                </Reveal>
              ))}
            </ul>
            <p>
              Services include research planning consultation, literature review guidance, analytical
              documentation, data presentation, thesis formatting and manuscript preparation assistance.
            </p>
          </Reveal>
          <Reveal index={1} variant="slideRight" className={styles.levelCard}>
            <h2>Pharm.D Academic Support</h2>
            <div className={styles.levelList}>
              <CheckList items={pharmdSupport} />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <Split image="literature" imageFirst>
          <h2>Ph.D. Research Documentation Support</h2>
          <CheckList items={phdSupport} />
          <p>All doctoral research remains under the research scholar’s direction and responsibility.</p>
        </Split>
      </Section>

      <Section tone="paper">
        <SectionHeading title="Our Project Support Process" />
        <StepFlow steps={process} />
      </Section>

      <CtaBand
        title="Need Help with Your Pharmacy Project?"
        text="Share your academic requirements with our team."
        label="Request Project Consultation"
        service={SERVICE}
      />
    </>
  );
}
