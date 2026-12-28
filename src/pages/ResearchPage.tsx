import { Button } from '../components/Button';
import { CtaBand } from '../components/CtaBand';
import { FeatureGrid } from '../components/FeatureGrid';
import { Notice } from '../components/Notice';
import { PageHero } from '../components/PageHero';
import { Section, SectionHeading } from '../components/Section';
import { StepFlow } from '../components/StepFlow';
import { usePageMeta } from '../hooks/usePageMeta';

const researchServices = [
  {
    title: 'Research Topic Consultation',
    text: 'Guidance on identifying research areas, developing research questions and assessing the academic scope of a proposed topic.',
  },
  {
    title: 'Literature Search Guidance',
    text: 'Support in identifying relevant scientific literature and organizing references from appropriate academic sources.',
  },
  {
    title: 'Manuscript Editing',
    text: 'Grammar correction, language improvement, clarity and consistency checks.',
  },
  {
    title: 'Journal Selection Guidance',
    text: 'Assistance in evaluating journal scope, publication policies, indexing claims, author guidelines and publication charges.',
  },
  {
    title: 'Reference Management',
    text: 'Vancouver, APA and other citation styles as required by the institution or journal.',
  },
  {
    title: 'Manuscript Formatting',
    text: 'Formatting according to the target journal’s author instructions.',
  },
  {
    title: 'Publication Submission Guidance',
    text: 'Assistance with preparing submission files, cover letters and documentation.',
  },
  {
    title: 'Reviewer Response Formatting',
    text: 'Support in organizing responses to reviewer comments and preparing revision documents.',
  },
];

const workflow = [
  'Research Draft',
  'Initial Review',
  'Editing',
  'Journal Selection',
  'Formatting',
  'Author Approval',
  'Submission Guidance',
];

const SERVICE = 'research-publication-support';

export default function ResearchPage() {
  usePageMeta(
    'Research & Publication',
    'Manuscript editing, formatting, reference management, journal selection and submission guidance for researchers and students.',
  );

  return (
    <>
      <PageHero
        title="Make Your Research Professionally Presentable"
        lead="Manuscript preparation assistance, editing, formatting and publication-related guidance for researchers and students."
        image="research-publication"
      >
        <Button to={`/contact?service=${SERVICE}`}>Discuss Your Research</Button>
      </PageHero>

      <Section>
        <SectionHeading title="Our Research Services">
          <p>
            Scientific research requires proper documentation, clear presentation, accurate referencing and
            appropriate journal selection.
          </p>
        </SectionHeading>
        <FeatureGrid features={researchServices} columns={4} />
      </Section>

      <Section tone="paper">
        <SectionHeading title="Our Publication Workflow" />
        <StepFlow steps={workflow} />
        <Notice title="Our Commitment">
          We do not guarantee publication acceptance, journal indexing or a specific publication timeline.
          Publication decisions remain with the journal and its reviewers.
        </Notice>
      </Section>

      <CtaBand service={SERVICE} />
    </>
  );
}
