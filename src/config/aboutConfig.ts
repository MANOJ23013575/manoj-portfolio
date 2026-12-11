export interface TimelineMilestone {
  id: string;
  step: string;
  roleOrDegree: string;
  institution: string;
  period: string;
  metric: string;
  defaultActive?: boolean;
  details: string[];
}

export interface InterestItem {
  id: 'software' | 'ai' | 'iot' | 'uiux';
  title: string;
  description: string;
}

export const ABOUT_COPY = {
  eyebrow: 'ABOUT ME',
  heading: 'A Little About Me',
  leadParagraph:
    "I'm a B.Tech Information Technology graduate from Saveetha Engineering College with a passion for software development, artificial intelligence and IoT.",
  accentParagraph:
    'My background in electrical and electronics engineering gives me a unique perspective on combining hardware and software to solve real-world problems.',
};

export const TIMELINE_DATA = {
  heading: 'My Journey',
  subtitle: 'Education & Experience',
  milestones: [
    {
      id: 'diploma',
      step: '01',
      roleOrDegree: 'Diploma in Electrical & Electronics Engineering',
      institution: 'Guru Raghavendra Polytechnic College',
      period: '2019 – 2022',
      metric: '85%',
      details: [
        'Grounded in electrical systems, electronics fundamentals, and hardware-level problem solving.',
      ],
    },
    {
      id: 'btech',
      step: '02',
      roleOrDegree: 'B.Tech Information Technology',
      institution: 'Saveetha Engineering College',
      period: '2023 – 2026',
      metric: 'CGPA: 7.91',
      defaultActive: true,
      details: [
        'Focused on software development, artificial intelligence, IoT architectures, and full-stack digital products.',
      ],
    },
    {
      id: 'internship',
      step: '03',
      roleOrDegree: 'Artificial Intelligence Intern',
      institution: 'Retech Solutions Pvt. Ltd., Chennai',
      period: 'June 2024 – July 2024',
      metric: '30 Days',
      details: [
        'Health Monitoring System Using Wearables.',
        'Practical exposure to AI model development and collaborative software engineering workflows.',
      ],
    },
  ] satisfies TimelineMilestone[],
};

export const INTEREST_ITEMS: InterestItem[] = [
  {
    id: 'software',
    title: 'Software Development',
    description: 'Building scalable web applications.',
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    description: 'Exploring AI to solve real-world problems.',
  },
  {
    id: 'iot',
    title: 'Internet of Things (IoT)',
    description: 'Working on smart and connected solutions.',
  },
  {
    id: 'uiux',
    title: 'UI/UX Design',
    description: 'Creating clean, intuitive interfaces.',
  },
];
