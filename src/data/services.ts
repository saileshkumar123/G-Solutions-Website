import type { ImageName } from './images';

export interface Service {
  slug: string;
  title: string;
  summary: string;
  linkLabel: string;
  to: string;
  image: ImageName;
  items: string[];
}

export const services: Service[] = [
  {
    slug: 'academic-project-support',
    title: 'Academic Project Support',
    summary:
      'Academic project planning, topic selection guidance, research methodology consultation, report formatting and presentation support.',
    linkLabel: 'Explore Academic Projects',
    to: '/pharmacy-projects',
    image: 'academic-projects',
    items: [
      'Project topic selection guidance',
      'Research proposal and synopsis formatting',
      'Research methodology consultation',
      'Literature search and reference guidance',
      'Experimental planning consultation',
      'Project report formatting',
      'Research presentation design',
      'Viva preparation guidance',
    ],
  },
  {
    slug: 'research-publication-support',
    title: 'Research & Publication Support',
    summary:
      'Research paper formatting, manuscript proofreading, reference management, journal selection guidance and publication submission assistance.',
    linkLabel: 'Explore Research Services',
    to: '/research-publication',
    image: 'research-publication',
    items: [
      'Research manuscript proofreading',
      'Scientific language editing',
      'Abstract and keyword formatting',
      'Journal selection assistance',
      'Reference and citation formatting',
      'Manuscript formatting',
      'Publication submission guidance',
      'Reviewer response formatting',
    ],
  },
  {
    slug: 'scientific-laboratory-documentation',
    title: 'Scientific & Laboratory Documentation',
    summary:
      'Scientific report formatting, analytical data presentation, graphical representation and laboratory documentation support using genuine experimental data.',
    linkLabel: 'Explore Scientific Services',
    to: '/scientific-documentation',
    image: 'scientific-documentation',
    items: [
      'FTIR data presentation',
      'UV spectroscopy data presentation',
      'Analytical report formatting',
      'Calibration curve presentation',
      'Formulation evaluation documentation',
      'Stability study data presentation',
      'Experimental record formatting',
      'Scientific graphs and tables',
    ],
  },
  {
    slug: 'educational-resources',
    title: 'Educational Resources',
    summary:
      'Academic notes, educational materials, seminar presentations, PowerPoint design and examination preparation resources.',
    linkLabel: 'Explore Educational Services',
    to: '/educational-resources',
    image: 'educational-resources',
    items: [
      'Pharmacy subject notes',
      'Academic study materials',
      'Seminar presentations',
      'PowerPoint preparation and design',
      'Scientific posters',
      'Educational infographics',
      'Examination preparation resources',
    ],
  },
  {
    slug: 'printing-documentation',
    title: 'Printing & Documentation',
    summary:
      'Thesis printing, project report preparation, spiral binding, hard binding and professional document presentation.',
    linkLabel: 'Explore Printing Services',
    to: '/printing',
    image: 'printing',
    items: [
      'Project report printing',
      'Thesis printing',
      'Spiral binding',
      'Soft binding',
      'Hard binding',
      'Academic document formatting',
      'Cover page and layout design',
    ],
  },
];
