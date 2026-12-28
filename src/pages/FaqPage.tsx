import { Accordion } from '../components/Accordion';
import { CtaBand } from '../components/CtaBand';
import { PageHero } from '../components/PageHero';
import { Section } from '../components/Section';
import { faqs } from '../data/faqs';
import { usePageMeta } from '../hooks/usePageMeta';

export default function FaqPage() {
  usePageMeta(
    'Frequently Asked Questions',
    'Answers about B.Pharm and M.Pharm support, publication assistance, laboratory testing, pricing, timelines and revisions.',
  );

  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        lead="What we provide, how pricing and timelines work, and what we do not guarantee."
      />
      <Section tone="paper">
        <Accordion items={faqs} />
      </Section>
      <CtaBand
        title="Still have a question?"
        text="Send it to us and our team will reply using the details you provide."
      />
    </>
  );
}
