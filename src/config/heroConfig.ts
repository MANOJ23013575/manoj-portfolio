export type NavSectionId = 'home' | 'about' | 'skills' | 'projects' | 'contact';

export interface NavItem {
  id: NavSectionId;
  label: string;
}

export interface HeroMetric {
  value: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'contact', label: 'CONTACT' },
];

export const HERO_DATA = {
  status: 'Open to Opportunities',
  name: 'MANOJ K',
  firstName: 'MANOJ',
  lastInitial: 'K',
  title: 'Software Developer',
  subtitle: 'Full Stack & AI Enthusiast',
  description:
    'I build intelligent digital experiences by combining software development, creative design, artificial intelligence, and IoT.',
  primaryCta: 'Explore Projects',
  secondaryCta: 'View Resume',
  downloadCta: 'Download Resume',
  resumeUrl: `${import.meta.env.BASE_URL}resume/Manoj_K_Resume.pdf`,
  resumeFileName: 'Manoj_K_Resume.pdf',
  metrics: [
    { value: '7.91', label: 'CGPA' },
    { value: '2026', label: 'Graduation Year' },
    { value: '02', label: 'Featured Projects' },
  ] satisfies HeroMetric[],
  socials: [
    {
      id: 'linkedin',
      label: 'LinkedIn profile',
      href: 'https://www.linkedin.com/in/manoj1014/',
    },
    {
      id: 'github',
      label: 'GitHub profile',
      href: 'https://github.com/MANOJ23013575',
    },
    {
      id: 'email',
      label: 'Send email',
      href: 'mailto:manojkesavan046@gmail.com',
    },
  ],
};
