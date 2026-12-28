const WHATSAPP_NUMBER = '918300577544';

const DEFAULT_GREETING =
  'Hello G³ SOLUTIONS, I would like to discuss an academic or research requirement.';

export const contact = {
  company: 'G³ SOLUTIONS',
  tagline: 'GUIDE • GROWTH • GOAL',
  business: 'Academic & Research Solutions',
  motto: 'Learn Better. Research Smarter. Grow Further.',
  email: 'g3solutions@zohomail.in',
  secondaryEmail: 'gopalakrishnan.ngkarmy@gmail.com',
  phoneDisplay: '+91 83005 77544',
  phoneHref: `tel:+${WHATSAPP_NUMBER}`,
  location: 'Tamil Nadu, India',
  hours: 'By appointment',
  consultation: 'Online and physical appointments',
  instagramHandle: '@g3pharmasolutions',
  instagramUrl: 'https://www.instagram.com/g3pharmasolutions',
} as const;

export function whatsappUrl(message: string = DEFAULT_GREETING): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function mailtoUrl(subject?: string, body?: string): string {
  const params = [
    subject && `subject=${encodeURIComponent(subject)}`,
    // Mail clients expect CRLF line breaks in mailto bodies.
    body && `body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`,
  ].filter(Boolean);
  return `mailto:${contact.email}${params.length ? `?${params.join('&')}` : ''}`;
}
