import { Button } from '../components/Button';
import { CheckList } from '../components/CheckList';
import { CtaBand } from '../components/CtaBand';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { Section, SectionHeading } from '../components/Section';
import { Split } from '../components/Split';
import { usePageMeta } from '../hooks/usePageMeta';

const resources = [
  'B.Pharm subject notes',
  'D.Pharm study resources',
  'M.Pharm learning materials',
  'Pharmacy practical learning resources',
  'Pharmacology study materials',
  'Pharmaceutical Chemistry notes',
  'Pharmaceutics study materials',
  'Pharmaceutical Analysis resources',
  'Seminar presentations',
  'Academic posters',
  'Educational PowerPoint presentations',
  'Examination preparation materials',
];

const SERVICE = 'educational-resources';

export default function EducationalPage() {
  usePageMeta(
    'Educational Resources',
    'Pharmacy subject notes, study materials, seminar presentations, academic posters and examination preparation resources.',
  );

  return (
    <>
      <PageHero
        title="Learn with Better Resources. Prepare with Confidence."
        lead="We support pharmacy students through professionally organized educational resources and presentation services."
        image="educational-resources"
      >
        <Button to={`/contact?service=${SERVICE}`}>Ask About Resources</Button>
      </PageHero>

      <Section>
        <SectionHeading title="Learning Resources for Pharmacy Students" />
        <Reveal>
          <CheckList items={resources} columns={2} />
        </Reveal>
      </Section>

      <Section tone="paper">
        <Split image="poster-presentation" imageFirst>
          <h2>Custom Educational Design</h2>
          <p>
            We help students and educators transform their content into structured, visually clear and professional
            educational materials.
          </p>
          <p>
            Resources are developed from original content or appropriately licensed materials, with sources
            acknowledged where required.
          </p>
        </Split>
      </Section>

      <CtaBand service={SERVICE} />
    </>
  );
}
