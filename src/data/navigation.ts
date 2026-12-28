export interface NavItem {
  label: string;
  to: string;
}

export const primaryNav: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Pharmacy Projects', to: '/pharmacy-projects' },
  { label: 'Research', to: '/research-publication' },
  { label: 'Contact', to: '/contact' },
];

export const companyNav: NavItem[] = [
  { label: 'Why Choose Us', to: '/why-choose-us' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Departments We Serve', to: '/departments' },
  { label: 'FAQ', to: '/faq' },
];

export const footerQuickLinks: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Services', to: '/services' },
  { label: 'Pharmacy Projects', to: '/pharmacy-projects' },
  { label: 'Research & Publication', to: '/research-publication' },
  { label: 'Contact Us', to: '/contact' },
];

export const legalNav: NavItem[] = [
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms & Conditions', to: '/terms' },
  { label: 'Academic Integrity', to: '/academic-integrity' },
];
