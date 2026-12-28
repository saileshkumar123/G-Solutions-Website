import { CtaBand } from '../components/CtaBand';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { Section, SectionHeading } from '../components/Section';
import { usePageMeta } from '../hooks/usePageMeta';
import styles from './DepartmentsPage.module.css';

const departments = [
  {
    short: 'D.Pharm',
    name: 'Diploma in Pharmacy',
    text: 'Academic notes, practical records, study resources and documentation.',
  },
  {
    short: 'B.Pharm',
    name: 'Bachelor of Pharmacy',
    text: 'Final-year project guidance, research documentation, educational resources and presentation support.',
  },
  {
    short: 'M.Pharm',
    name: 'Master of Pharmacy',
    text: 'Postgraduate research documentation, thesis formatting, analytical data presentation and publication assistance.',
  },
  {
    short: 'Pharm.D',
    name: 'Doctor of Pharmacy',
    text: 'Clinical case documentation, research presentations and educational resources.',
  },
  {
    short: 'Ph.D.',
    name: 'Research Scholars',
    text: 'Research manuscript editing, thesis formatting and publication assistance.',
  },
];

const futureDisciplines = [
  'Nursing',
  'Biotechnology',
  'Microbiology',
  'Biochemistry',
  'Chemistry',
  'Life Sciences',
  'Allied Health Sciences',
];

export default function DepartmentsPage() {
  usePageMeta(
    'Departments We Serve',
    'Academic support for D.Pharm, B.Pharm, M.Pharm, Pharm.D and Ph.D. research scholars across Pharmacy and Healthcare.',
  );

  return (
    <>
      <PageHero
        eyebrow="Departments We Serve"
        title="Academic Support Across Pharmacy & Healthcare"
        lead="Our initial focus is Pharmacy and Healthcare education."
        image="departments"
      />

      <Section>
        <ul className={styles.departments}>
          {departments.map(({ short, name, text }) => (
            <Reveal as="li" key={short} variant="slideLeft" className={styles.department}>
              <span className={styles.short}>{short}</span>
              <h2>{name}</h2>
              <p>{text}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="paper">
        <SectionHeading title="Future Expansion">
          <p>We plan to extend our academic services to:</p>
        </SectionHeading>
        <ul className={styles.future}>
          {futureDisciplines.map((discipline, index) => (
            <Reveal as="li" key={discipline} index={index} variant="scaleIn">
              {discipline}
            </Reveal>
          ))}
        </ul>
        <Reveal index={3}>
          <p className={styles.note}>
            Service availability will be expanded according to qualified expertise and operational capacity.
          </p>
        </Reveal>
      </Section>

      <CtaBand />
    </>
  );
}
