import {
  BadgeIndianRupee,
  FileCheck,
  LockKeyhole,
  Pill,
  Scale,
  Truck,
  UserRoundCheck,
  Video,
} from 'lucide-react';
import { CtaBand } from '../components/CtaBand';
import { FeatureGrid } from '../components/FeatureGrid';
import { PageHero } from '../components/PageHero';
import { Section, SectionHeading } from '../components/Section';
import { usePageMeta } from '../hooks/usePageMeta';

const differences = [
  {
    icon: Pill,
    title: 'Pharmacy-Focused Knowledge',
    text: 'We begin with a strong focus on pharmaceutical sciences and healthcare education.',
  },
  {
    icon: UserRoundCheck,
    title: 'Personalized Guidance',
    text: 'Every academic requirement is different. We discuss your specific needs before recommending services.',
  },
  {
    icon: FileCheck,
    title: 'Professional Presentation',
    text: 'We emphasize structured formatting, readability and consistent documentation.',
  },
  {
    icon: BadgeIndianRupee,
    title: 'Transparent Pricing',
    text: 'Customers receive a clear quotation before work begins.',
  },
  {
    icon: Video,
    title: 'Flexible Consultation',
    text: 'Online communication and scheduled physical consultations are available.',
  },
  {
    icon: LockKeyhole,
    title: 'Confidentiality',
    text: 'Customer documents and unpublished research are handled responsibly.',
  },
  {
    icon: Scale,
    title: 'Ethical Academic Support',
    text: 'We promote genuine learning, original research and responsible academic practices.',
  },
  {
    icon: Truck,
    title: 'Customer-Focused Delivery',
    text: 'We clearly communicate service scope, timelines and revision terms.',
  },
];

export default function WhyChooseUsPage() {
  usePageMeta(
    'Why Choose Us',
    'Pharmacy-focused knowledge, personalized guidance, transparent pricing, confidentiality and ethical academic support.',
  );

  return (
    <>
      <PageHero
        eyebrow="Why Choose Us"
        title="Your Academic Support Partner"
        lead="Guidance shaped around your requirement, with clear scope and responsible academic practice."
        image="why-choose-us"
      />
      <Section>
        <SectionHeading title="What Makes G³ SOLUTIONS Different?" />
        <FeatureGrid features={differences} columns={4} />
      </Section>
      <CtaBand />
    </>
  );
}
