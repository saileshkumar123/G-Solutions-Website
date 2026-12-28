import { Activity, Beaker, ClipboardCheck, FlaskConical, Microscope } from 'lucide-react';
import { Button } from '../components/Button';
import { CheckList } from '../components/CheckList';
import { CtaBand } from '../components/CtaBand';
import { FeatureGrid } from '../components/FeatureGrid';
import { Notice } from '../components/Notice';
import { PageHero } from '../components/PageHero';
import { Section, SectionHeading } from '../components/Section';
import { Split } from '../components/Split';
import { usePageMeta } from '../hooks/usePageMeta';

const documentationServices = [
  'FTIR spectrum presentation',
  'UV spectroscopy data presentation',
  'Calibration curve plotting',
  'Analytical report formatting',
  'Formulation evaluation tables',
  'Dissolution profile graphs',
  'Stability study data presentation',
  'Experimental observation formatting',
  'Scientific figure and table preparation',
  'Research documentation editing',
];

const researchAreas = [
  {
    icon: Beaker,
    title: 'Preformulation Studies',
    text: 'Documentation of solubility, compatibility and other genuine preformulation findings.',
  },
  {
    icon: FlaskConical,
    title: 'Formulation Development',
    text: 'Organization of formulation compositions, process details and evaluation observations.',
  },
  {
    icon: Microscope,
    title: 'Pharmaceutical Analysis',
    text: 'Presentation of assay, calibration, analytical methods and validation findings.',
  },
  {
    icon: ClipboardCheck,
    title: 'Dosage Form Evaluation',
    text: 'Documentation of appropriate physical and pharmaceutical evaluation parameters.',
  },
  {
    icon: Activity,
    title: 'Stability Studies',
    text: 'Organization of genuine stability observations and results.',
  },
];

const qualityChecks = [
  'Customer-provided source data is retained for traceability',
  'Calculations and graphs are reviewed',
  'Units and labels are checked',
  'Missing or inconsistent data is flagged',
  'Results are not altered to achieve desired outcomes',
];

const SERVICE = 'scientific-laboratory-documentation';

export default function ScientificPage() {
  usePageMeta(
    'Scientific & Laboratory Documentation',
    'Presentation of genuine FTIR, UV, calibration, dissolution and stability data, with formatted analytical reports, graphs and tables.',
  );

  return (
    <>
      <PageHero
        eyebrow="Scientific Documentation"
        title="Present Your Scientific Work with Clarity and Accuracy"
        lead="We assist students and researchers in presenting genuine laboratory observations, analytical results, graphs, tables and experimental documentation."
        image="scientific-documentation"
      >
        <Button to={`/contact?service=${SERVICE}`}>Discuss Your Data</Button>
      </PageHero>

      <Section>
        <Split image="dissolution">
          <h2>Scientific Documentation & Data Presentation</h2>
          <p>Scientific data must be organized and presented in a clear, consistent and understandable format.</p>
          <CheckList items={documentationServices} columns={2} />
        </Split>
      </Section>

      <Section tone="paper">
        <SectionHeading title="Pharmaceutical Research Areas" />
        <FeatureGrid features={researchAreas} />
      </Section>

      <Section>
        <SectionHeading title="Quality and Accuracy" />
        <CheckList items={qualityChecks} />
        <Notice title="Laboratory testing">
          Laboratory testing and experimental services are offered only through appropriately qualified and
          verified laboratory partners, where available and agreed in advance.
        </Notice>
      </Section>

      <CtaBand service={SERVICE} />
    </>
  );
}
