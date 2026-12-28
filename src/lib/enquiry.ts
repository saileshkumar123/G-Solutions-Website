import { mailtoUrl, whatsappUrl } from '../config/contact';
import { services } from '../data/services';

export type Channel = 'whatsapp' | 'email';

export interface EnquiryValues {
  name: string;
  mobile: string;
  email: string;
  qualification: string;
  institution: string;
  department: string;
  service: string;
  title: string;
  description: string;
  consultation: 'Online' | 'Offline';
  completionDate: string;
  file: File | null;
  channel: Channel;
  consent: boolean;
}

export type EnquiryErrors = Partial<Record<keyof EnquiryValues, string>>;

export const DESCRIPTION_LIMIT = 1000;
const MAX_FILE_MB = 20;

export const qualificationOptions = [
  'D.Pharm',
  'B.Pharm',
  'M.Pharm',
  'Pharm.D',
  'Ph.D. / Research Scholar',
  'Academic professional',
  'Institution',
  'Other',
];

export const serviceOptions = [
  ...services.map(({ slug, title }) => ({ value: slug, label: title })),
  { value: 'institutional-enquiry', label: 'Institutional Enquiry' },
  { value: 'other', label: 'Other' },
];

export function createEnquiry(service: string | null): EnquiryValues {
  return {
    name: '',
    mobile: '',
    email: '',
    qualification: '',
    institution: '',
    department: '',
    service: serviceOptions.some(({ value }) => value === service) ? (service ?? '') : '',
    title: '',
    description: '',
    consultation: 'Online',
    completionDate: '',
    file: null,
    channel: 'whatsapp',
    consent: false,
  };
}

/** Today in the visitor's time zone as YYYY-MM-DD, the format date inputs use. */
export function today(): string {
  return new Date().toLocaleDateString('en-CA');
}

export function validateEnquiry(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const digitCount = values.mobile.replace(/\D/g, '').length;
  const email = values.email.trim();

  if (!values.name.trim()) errors.name = 'Enter your full name.';
  if (!values.mobile.trim()) errors.mobile = 'Enter your mobile number.';
  else if (!/^\+?[\d\s()-]+$/.test(values.mobile.trim()) || digitCount < 10 || digitCount > 15)
    errors.mobile = 'Enter a valid mobile number with at least 10 digits.';
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = 'Enter a valid email address, such as name@example.com.';
  if (!values.service) errors.service = 'Choose the service you need.';
  if (!values.description.trim()) errors.description = 'Describe what you need help with.';
  if (values.completionDate && values.completionDate < today())
    errors.completionDate = 'Choose today or a later date.';
  if (values.file && values.file.size > MAX_FILE_MB * 1024 * 1024)
    errors.file = `Choose a file smaller than ${MAX_FILE_MB} MB.`;
  if (!values.consent) errors.consent = 'Agree to the Privacy Policy to continue.';

  return errors;
}

export function formatEnquiry(values: EnquiryValues): string {
  const service = serviceOptions.find(({ value }) => value === values.service)?.label ?? values.service;
  const lines: [string, string][] = [
    ['Name', values.name],
    ['Mobile', values.mobile],
    ['Email', values.email],
    ['Qualification', values.qualification],
    ['College / Institution', values.institution],
    ['Department / Subject', values.department],
    ['Service', service],
    ['Project / Research title', values.title],
    ['Consultation', values.consultation],
    ['Expected completion', values.completionDate.split('-').reverse().join('-')],
    ['Document to attach', values.file?.name ?? ''],
  ];
  const details = lines
    .filter(([, value]) => value.trim())
    .map(([label, value]) => `${label}: ${value.trim()}`)
    .join('\n');
  return `New enquiry for G³ SOLUTIONS\n\n${details}\n\nRequirement:\n${values.description.trim()}`;
}

export function enquiryUrl(channel: Channel, values: EnquiryValues): string {
  const message = formatEnquiry(values);
  return channel === 'whatsapp'
    ? whatsappUrl(message)
    : mailtoUrl(`Website enquiry from ${values.name.trim()}`, message);
}

export function openEnquiry(channel: Channel, values: EnquiryValues): void {
  const url = enquiryUrl(channel, values);
  if (channel === 'whatsapp') window.open(url, '_blank', 'noopener,noreferrer');
  else window.location.href = url;
}
