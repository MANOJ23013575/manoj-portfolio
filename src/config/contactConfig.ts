export type InquiryType =
  | 'personal'
  | 'freelance'
  | 'networking'
  | 'collaboration';

export interface InquiryOption {
  id: InquiryType;
  label: string;
}

export const CONTACT_COPY = {
  sectionLabel: '05 / CONTACT',
  headlineLine1: "Let's make something",
  headlineAccent: 'exceptional.',
  description:
    "I'm a software developer exploring the intersection of technology, design and human experience.",
  envelopeLabel: 'PRIVATE CORRESPONDENCE',
  letterGreeting: 'Dear Manoj,',
  submitLabel: 'Seal & Send',
  footer: '© 2026 MANOJ K',
} as const;

export const CONTACT_CARD_DATA = {
  name: 'MANOJ K',
  role: 'SOFTWARE DEVELOPER',
  subtitle: 'Full Stack & AI Enthusiast',
  affiliation: 'Member of M2V Technology',
  portraitSrc: '/assets/portrait.png',
  email: 'manojkesavan046@gmail.com',
  socials: [
    {
      id: 'instagram',
      label: 'Instagram',
      href: 'https://www.instagram.com/_itsz._m.a.n.o.j_/',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/manoj1014/',
    },
  ],
  reverse: {
    degree: 'B.Tech — Information Technology',
    college: 'Saveetha Engineering College',
    graduated: 'Graduated: 2026',
    cgpa: 'CGPA: 7.91',
  },
} as const;

export const M2V_BRAND = {
  name: 'M2V TECHNOLOGY',
  logoSrc: '/assets/m2v-logo.png',
  links: [
    {
      id: 'website',
      label: 'Website',
      href: 'https://m2v-technology.m2vtechnology-co.workers.dev/',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      href: 'https://www.instagram.com/m2vtechnology.co/',
    },
  ],
} as const;

export const INQUIRY_OPTIONS: readonly InquiryOption[] = [
  { id: 'personal', label: 'Personal enquiry' },
  { id: 'freelance', label: 'Freelance project' },
  { id: 'networking', label: 'Professional networking' },
  { id: 'collaboration', label: 'Business collaboration' },
] as const;

export const CONTACT_FORM_ENDPOINT: string =
  (import.meta as unknown as { env?: Record<string, string | undefined> }).env
    ?.VITE_CONTACT_ENDPOINT ?? '';
