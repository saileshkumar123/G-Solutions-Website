import type { ImageName } from './images';

interface SlideLink {
  label: string;
  to: string;
}

export interface HeroSlide {
  image: ImageName;
  title: string;
  /** Second part of the heading, shown in gold. */
  accent: string;
  text: string;
  primary: SlideLink;
  secondary: SlideLink;
  /** Completes "I would like to discuss …" in the WhatsApp message. */
  topic: string;
}

/** The home page hero, in order. The first slide holds the page's main heading. */
export const heroSlides: HeroSlide[] = [
  {
    image: 'hero',
    title: 'Your Academic Journey.',
    accent: 'Our Professional Guidance.',
    text: 'Your trusted partner for academic guidance, pharmaceutical project support, research assistance, scientific documentation and educational services.',
    primary: { label: 'Get a Free Consultation', to: '/contact' },
    secondary: { label: 'Explore Our Services', to: '/services' },
    topic: 'an academic or research requirement',
  },
  {
    image: 'pharmacy-projects',
    title: 'Turn Your Research Ideas into',
    accent: 'Structured Academic Work.',
    text: 'Pharmacy-focused project guidance and documentation support for Diploma, Undergraduate, Postgraduate and Doctoral-level students.',
    primary: { label: 'Explore Academic Projects', to: '/pharmacy-projects' },
    secondary: { label: 'Request Consultation', to: '/contact?service=academic-project-support' },
    topic: 'a pharmacy project',
  },
  {
    image: 'research-publication',
    title: 'Make Your Research',
    accent: 'Professionally Presentable.',
    text: 'Manuscript preparation assistance, editing, formatting and publication-related guidance for researchers and students.',
    primary: { label: 'Explore Research Services', to: '/research-publication' },
    secondary: { label: 'Discuss Your Research', to: '/contact?service=research-publication-support' },
    topic: 'research and publication support',
  },
  {
    image: 'scientific-documentation',
    title: 'Present Your Scientific Work with',
    accent: 'Clarity and Accuracy.',
    text: 'We assist students and researchers in presenting genuine laboratory observations, analytical results, graphs, tables and experimental documentation.',
    primary: { label: 'Explore Scientific Services', to: '/scientific-documentation' },
    secondary: { label: 'Discuss Your Data', to: '/contact?service=scientific-laboratory-documentation' },
    topic: 'scientific documentation',
  },
  {
    image: 'educational-resources',
    title: 'Learn with Better Resources.',
    accent: 'Prepare with Confidence.',
    text: 'We support pharmacy students through professionally organized educational resources and presentation services.',
    primary: { label: 'Explore Educational Services', to: '/educational-resources' },
    secondary: { label: 'Ask About Resources', to: '/contact?service=educational-resources' },
    topic: 'educational resources',
  },
  {
    image: 'printing',
    title: 'From Digital Documents to',
    accent: 'Professional Printed Reports.',
    text: 'We provide academic printing and documentation services for students, researchers and educational institutions.',
    primary: { label: 'Explore Printing Services', to: '/printing' },
    secondary: { label: 'Request a Quotation', to: '/contact?service=printing-documentation' },
    topic: 'printing and binding',
  },
];
