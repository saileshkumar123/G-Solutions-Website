import { CheckList } from '../components/CheckList';
import { CtaBand } from '../components/CtaBand';
import { Notice } from '../components/Notice';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { Section, SectionHeading } from '../components/Section';
import { usePageMeta } from '../hooks/usePageMeta';

const notProvided = [
  'Ghostwritten academic submissions',
  'Fabricated experimental observations',
  'Manipulated research findings',
  'False laboratory or analytical certificates',
  'Unauthorized academic credentials',
  'Guaranteed publication or plagiarism outcomes',
  'Work intended to misrepresent a student’s knowledge or research contribution',
];

export default function IntegrityPage() {
  usePageMeta(
    'Academic Integrity',
    'Our commitment to honesty, originality and genuine learning, and the work we do not provide.',
  );

  return (
    <>
      <PageHero
        title="Responsible Academic & Research Support"
        lead="We believe academic development should be built on honesty, originality and genuine learning."
        image="academic-integrity"
      />
      <Section>
        <SectionHeading title="We do not provide">
          <p>
            Our services are designed to support students and researchers without compromising their academic
            responsibilities.
          </p>
        </SectionHeading>
        <Reveal>
          <CheckList items={notProvided} kind="excluded" />
        </Reveal>
        <Notice title="Your responsibility, our role">
          Students and researchers remain responsible for their own academic work, source verification, data
          accuracy and compliance with their institution’s rules. We aim to guide, educate, organize and improve
          the presentation of genuine academic work.
        </Notice>
      </Section>
      <CtaBand />
    </>
  );
}
