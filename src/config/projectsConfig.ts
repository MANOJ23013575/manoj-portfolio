export type ProjectId = 'smart-egate' | 'your-roommate';

export type ProjectTechLogoKey =
  | 'python'
  | 'vision'
  | 'esp32'
  | 'arduino'
  | 'react'
  | 'firebase';

export interface ProjectTechnology {
  name: string;
  logo?: ProjectTechLogoKey;
  detail: string;
}

export interface ProjectCaseStudyData {
  id: ProjectId;
  fileNumber: string;
  name: string;
  category: string;
  description: string;
  folderTone: 'forest' | 'terracotta';
  overview: {
    problem: string;
    solution: string;
    purpose: string;
    contribution: string;
  };
  technologies: readonly ProjectTechnology[];
  features?: readonly string[];
  liveUrl?: string;
  sourceUrl?: string;
}

export type RoommateFilterTag = 'All' | 'Quiet Study' | 'Early Bird' | 'Night Owl' | 'Near Campus';

export interface SampleRoommateProfile {
  id: string;
  name: string;
  role: string;
  locality: string;
  budget: string;
  schedule: string;
  tags: Exclude<RoommateFilterTag, 'All'>[];
  bio: string;
  preferences: string[];
  initials: string;
  avatarTone: string;
}

export const PROJECTS_COPY = {
  eyebrow: '04 / SELECTED WORK',
  heading: 'Ideas into existence.',
  subtitle: "A collection of things I've designed, engineered and built.",
} as const;

export const PROJECT_FILES: readonly ProjectCaseStudyData[] = [
  {
    id: 'smart-egate',
    fileNumber: '01',
    name: 'Scalable Smart E-Gate System',
    category: 'Artificial Intelligence & Internet of Things',
    description:
      'An intelligent access control system combining computer vision and IoT to automate entry management.',
    folderTone: 'forest',
    overview: {
      problem:
        'Manual entry checkpoints create bottlenecks, rely on continuous human supervision, and lack automated verification logs.',
      solution:
        'An automated access pipeline pairing Python-based computer vision verification with ESP32 and Arduino microcontroller actuation to control motorized gate barriers.',
      purpose:
        'Provide a scalable, contactless, and modular hardware-software architecture for campus or facility entry management.',
      contribution:
        'Designed the end-to-end system flow, integrated optical detection scripts with microcontroller serial/IoT signaling, and prototyped the gate actuation logic.',
    },
    technologies: [
      {
        name: 'Python',
        logo: 'python',
        detail: 'Core runtime for optical frame processing and verification logic.',
      },
      {
        name: 'Computer Vision',
        logo: 'vision',
        detail: 'Camera-based visual detection pipeline for entry authorization.',
      },
      {
        name: 'ESP32',
        logo: 'esp32',
        detail: 'Connected microcontroller handling wireless telemetry and relay commands.',
      },
      {
        name: 'Arduino',
        logo: 'arduino',
        detail: 'Embedded hardware controller driving gate actuator and status indicators.',
      },
    ],
    liveUrl: undefined,
    sourceUrl: undefined,
  },
  {
    id: 'your-roommate',
    fileNumber: '02',
    name: 'yourRoommate',
    category: 'Full Stack Web Development',
    description:
      'A web application designed to help users discover and connect with suitable roommates.',
    folderTone: 'terracotta',
    overview: {
      problem:
        'Students and young professionals often rely on fragmented social posts to find compatible roommates near campuses or workplaces.',
      solution:
        'A focused React and Firebase web application with Google Authentication, lifestyle-based roommate matching, and direct WhatsApp connection.',
      purpose:
        'Simplify roommate discovery by surfacing compatibility preferences, schedules, and locality details in one structured interface.',
      contribution:
        'Designed the UI/UX flow, built the responsive React component architecture, and integrated Firebase authentication, data persistence, and WhatsApp handoff.',
    },
    technologies: [
      {
        name: 'React',
        logo: 'react',
        detail: 'Component-driven frontend for responsive discovery and filtering.',
      },
      {
        name: 'Firebase',
        logo: 'firebase',
        detail: 'Cloud backend for user profiles, matching queries, and hosting.',
      },
      {
        name: 'Google Authentication',
        detail: 'One-click verified sign-in flow powered by Firebase Auth.',
      },
      {
        name: 'Roommate matching',
        detail: 'Lifestyle, schedule, and locality preference filtering.',
      },
      {
        name: 'WhatsApp integration',
        detail: 'Direct peer-to-peer conversation handoff once a match is selected.',
      },
    ],
    liveUrl: undefined,
    sourceUrl: undefined,
  },
] as const;

export const ROOMMATE_FILTER_TAGS: readonly RoommateFilterTag[] = [
  'All',
  'Quiet Study',
  'Early Bird',
  'Night Owl',
  'Near Campus',
] as const;

export const SAMPLE_ROOMMATES: readonly SampleRoommateProfile[] = [
  {
    id: 'sample-aarav',
    name: 'Aarav Menon',
    role: 'Final-Year CS Student',
    locality: 'Thandalam · 800m to Campus',
    budget: '₹7,500 / mo',
    schedule: 'Early Bird · 6:30 AM',
    tags: ['Early Bird', 'Quiet Study', 'Near Campus'],
    bio: 'Prefers a calm, organized two-bedroom flat near campus for coding projects and exam prep.',
    preferences: ['Non-smoker', 'Clean kitchen', 'Shared Wi-Fi'],
    initials: 'AM',
    avatarTone: '#0D5C46',
  },
  {
    id: 'sample-neha',
    name: 'Neha Krishnan',
    role: 'UI/UX & Frontend Intern',
    locality: 'Porur · Transit Link',
    budget: '₹8,500 / mo',
    schedule: 'Night Owl · Late Design Sprints',
    tags: ['Night Owl', 'Quiet Study'],
    bio: 'Works remote UI sprints in the evening; respects quiet mornings and shared workspace etiquette.',
    preferences: ['Study desk space', 'Flexible dinner', 'High-speed fiber'],
    initials: 'NK',
    avatarTone: '#B84A1B',
  },
  {
    id: 'sample-rohan',
    name: 'Rohan Verma',
    role: 'Embedded Systems Builder',
    locality: 'Poonamallee · 1.2km to Campus',
    budget: '₹6,800 / mo',
    schedule: 'Early Bird · Morning Run',
    tags: ['Early Bird', 'Near Campus'],
    bio: 'Neat robotics & IoT tinkerer looking for a friendly flatmate sharing commute and groceries.',
    preferences: ['Morning fitness', 'Balcony light', 'Bike parking'],
    initials: 'RV',
    avatarTone: '#70492F',
  },
  {
    id: 'sample-diya',
    name: 'Diya Nair',
    role: 'AI Research Undergraduate',
    locality: 'Guindy · Metro Access',
    budget: '₹9,000 / mo',
    schedule: 'Night Owl · Quiet Hours 11 PM',
    tags: ['Night Owl', 'Near Campus'],
    bio: 'Bookish, tidy, and easygoing; enjoys weekend filter coffee and peaceful study sessions.',
    preferences: ['Study-friendly', 'Vegetarian kitchen', 'Good natural light'],
    initials: 'DN',
    avatarTone: '#8C6A34',
  },
] as const;
