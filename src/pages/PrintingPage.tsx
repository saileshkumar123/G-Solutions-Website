import { Button } from '../components/Button';
import { CheckList } from '../components/CheckList';
import { CtaBand } from '../components/CtaBand';
import { PageHero } from '../components/PageHero';
import { Section, SectionHeading } from '../components/Section';
import { Split } from '../components/Split';
import { StepFlow } from '../components/StepFlow';
import { usePageMeta } from '../hooks/usePageMeta';

const printingServices = [
  'B.Pharm project reports',
  'M.Pharm dissertations',
  'Pharm.D academic reports',
  'Research articles',
  'Thesis printing',
  'Seminar documents',
  'Academic journals',
  'Spiral binding',
  'Soft binding',
  'Hard binding',
  'Cover design and formatting',
];

const printingProcess = [
  'Document Submission',
  'Formatting Check',
  'Customer Approval',
  'Printing',
  'Binding',
  'Quality Check',
  'Delivery',
];

const SERVICE = 'printing-documentation';

export default function PrintingPage() {
  usePageMeta(
    'Printing & Documentation',
    'Academic printing and binding for project reports, dissertations and theses, with spiral, soft and hard binding options.',
  );

  return (
    <>
      <PageHero
        eyebrow="Printing & Documentation"
        title="From Digital Documents to Professional Printed Reports"
        lead="We provide academic printing and documentation services for students, researchers and educational institutions."
        image="printing"
      >
        <Button to={`/contact?service=${SERVICE}`}>Request a Printing Quotation</Button>
      </PageHero>

      <Section>
        <Split image="binding">
          <h2>Professional Academic Printing & Binding</h2>
          <CheckList items={printingServices} columns={2} />
        </Split>
      </Section>

      <Section tone="paper">
        <SectionHeading title="Printing Process">
          <p>
            Final printing charges depend on page count, colour requirements, paper quality, binding type and
            delivery location.
          </p>
        </SectionHeading>
        <StepFlow steps={printingProcess} />
      </Section>

      <CtaBand service={SERVICE} />
    </>
  );
}
