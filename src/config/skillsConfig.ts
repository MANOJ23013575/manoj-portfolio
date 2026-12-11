export type SkillCategoryId =
  | 'programming'
  | 'frontend'
  | 'backend'
  | 'databases'
  | 'tools'
  | 'design_ai'
  | 'learning';

export type SkillLogoKey =
  | 'c'
  | 'java'
  | 'python'
  | 'javascript'
  | 'html5'
  | 'css3'
  | 'react'
  | 'flutter'
  | 'responsive'
  | 'springboot'
  | 'hibernate'
  | 'restapi'
  | 'json'
  | 'sql'
  | 'mysql'
  | 'firebase'
  | 'mongodb'
  | 'db_fundamentals'
  | 'vscode'
  | 'git'
  | 'github'
  | 'docker'
  | 'figma'
  | 'stitch'
  | 'uiux'
  | 'wireframing'
  | 'prototyping'
  | 'antigravity'
  | 'prompt'
  | 'aicode'
  | 'aiintegration'
  | 'arduino'
  | 'esp32'
  | 'iot'
  | 'embedded'
  | 'eee'
  | 'oop'
  | 'debugging';

export interface SkillNodeItem {
  id: string;
  name: string;
  logo: SkillLogoKey;
  summary: string;
  role: string;
}

export interface SkillCoreCategory {
  id: SkillCategoryId;
  label: string;
  headline: string;
  description: string;
  skills: readonly SkillNodeItem[];
}

export const SKILLS_CORE_COPY = {
  eyebrow: 'THE DEVELOPER CORE',
  heading: 'Curiosity. Engineered.',
  subtitle: 'The technologies behind my ideas.',
  interactionHint: 'Drag to orbit · Hover to inspect · Click any node to focus',
} as const;

export const SKILL_CORE_CATEGORIES: readonly SkillCoreCategory[] = [
  {
    id: 'programming',
    label: 'Programming',
    headline: 'Foundational Languages',
    description:
      'Low-level memory intuition, object-oriented discipline, rapid scripting, and expressive web logic.',
    skills: [
      {
        id: 'prog-c',
        name: 'C',
        logo: 'c',
        role: 'Systems & Memory Foundations',
        summary:
          'Structured procedural logic, pointers, and hardware-close thinking that anchor how I reason about performance.',
      },
      {
        id: 'prog-java',
        name: 'Java',
        logo: 'java',
        role: 'Strongly-Typed Core',
        summary:
          'Clean object-oriented architecture and reliable backend services built with strict type safety.',
      },
      {
        id: 'prog-python',
        name: 'Python',
        logo: 'python',
        role: 'Automation & Prototyping',
        summary:
          'Readable scripting, data handling, and fast experimentation from concept to working prototype.',
      },
      {
        id: 'prog-javascript',
        name: 'JavaScript',
        logo: 'javascript',
        role: 'Interactive Web Runtime',
        summary:
          'Event-driven UI behavior, asynchronous flows, and real-time browser experiences.',
      },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    headline: 'Interface Engineering',
    description:
      'Tactile, responsive interfaces crafted with semantic structure, fluid motion, and component precision.',
    skills: [
      {
        id: 'fe-html5',
        name: 'HTML5',
        logo: 'html5',
        role: 'Semantic Markup',
        summary:
          'Accessible document structure, landmarks, and clean semantic foundations for every interface.',
      },
      {
        id: 'fe-css3',
        name: 'CSS3',
        logo: 'css3',
        role: 'Layout & Visual Craft',
        summary:
          'Grid, Flexbox, custom properties, and compositor-friendly transitions tuned for editorial clarity.',
      },
      {
        id: 'fe-react',
        name: 'React.js',
        logo: 'react',
        role: 'Component Architecture',
        summary:
          'Composable state-driven interfaces, custom hooks, and interactive 3D/DOM integrations.',
      },
      {
        id: 'fe-flutter',
        name: 'Flutter',
        logo: 'flutter',
        role: 'Cross-Platform UI',
        summary:
          'Expressive multi-platform widgets and smooth native-feeling mobile layouts from a single codebase.',
      },
      {
        id: 'fe-responsive',
        name: 'Responsive Design',
        logo: 'responsive',
        role: 'Fluid Viewports',
        summary:
          'Adaptive typography, touch-friendly ergonomics, and balanced proportions across desktop and mobile.',
      },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    headline: 'Server & Architecture',
    description:
      'Structured Java services, clean domain modeling, ORM persistence, and predictable API contracts.',
    skills: [
      {
        id: 'be-springboot',
        name: 'Spring Boot',
        logo: 'springboot',
        role: 'Application Framework',
        summary:
          'Production-ready Java microservices, dependency injection, and clean controller-service layering.',
      },
      {
        id: 'be-hibernate',
        name: 'Hibernate',
        logo: 'hibernate',
        role: 'Object-Relational Mapping',
        summary:
          'Bridging Java domain models to relational tables with clean entity relationships and queries.',
      },
      {
        id: 'be-oop',
        name: 'OOP',
        logo: 'oop',
        role: 'Design Paradigm',
        summary:
          'Encapsulation, abstraction, and modular interfaces that keep growing codebases maintainable.',
      },
      {
        id: 'be-rest',
        name: 'REST API fundamentals',
        logo: 'restapi',
        role: 'Service Contracts',
        summary:
          'Resource-oriented endpoints, clear HTTP semantics, and structured JSON payloads.',
      },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    headline: 'Data Persistence',
    description:
      'Relational schemas, structured queries, and cloud-synced document stores tailored to each product.',
    skills: [
      {
        id: 'db-sql',
        name: 'SQL',
        logo: 'sql',
        role: 'Query Language',
        summary:
          'Joins, aggregations, indexing awareness, and disciplined relational data modeling.',
      },
      {
        id: 'db-mysql',
        name: 'MySQL',
        logo: 'mysql',
        role: 'Relational Engine',
        summary:
          'Transactional schemas and dependable structured storage for Java and web applications.',
      },
      {
        id: 'db-firebase',
        name: 'Firebase',
        logo: 'firebase',
        role: 'Realtime Cloud Platform',
        summary:
          'Authentication, Firestore sync, and rapid cloud-backed prototyping for mobile and web.',
      },
      {
        id: 'db-mongodb',
        name: 'MongoDB',
        logo: 'mongodb',
        role: 'Document Store',
        summary:
          'Flexible JSON-like collections for evolving schemas and fast iteration.',
      },
    ],
  },
  {
    id: 'tools',
    label: 'Development Tools',
    headline: 'Workflow & Tooling',
    description:
      'Daily engineering environment for editing, version control, containerization, and AI-native velocity.',
    skills: [
      {
        id: 'tool-vscode',
        name: 'VS Code',
        logo: 'vscode',
        role: 'Primary Editor',
        summary:
          'Tailored workspace extensions, debugging workflows, and fast keyboard-driven editing.',
      },
      {
        id: 'tool-git',
        name: 'Git',
        logo: 'git',
        role: 'Version Control',
        summary:
          'Atomic commits, clean branching strategies, and confident codebase history.',
      },
      {
        id: 'tool-github',
        name: 'GitHub',
        logo: 'github',
        role: 'Collaboration & Hosting',
        summary:
          'Pull requests, issue tracking, and open-source project stewardship.',
      },
      {
        id: 'tool-docker',
        name: 'Docker',
        logo: 'docker',
        role: 'Containerization',
        summary:
          'Reproducible runtime environments and clean service packaging across machines.',
      },
      {
        id: 'tool-antigravity',
        name: 'Google Antigravity',
        logo: 'antigravity',
        role: 'AI-Native IDE',
        summary:
          'Agentic coding workflows, rapid architecture exploration, and high-craft iteration.',
      },
    ],
  },
  {
    id: 'design_ai',
    label: 'Design and AI',
    headline: 'Craft & Intelligence',
    description:
      'Where editorial visual systems meet human-centered UX and structured AI collaboration.',
    skills: [
      {
        id: 'da-figma',
        name: 'Figma',
        logo: 'figma',
        role: 'Interface Design',
        summary:
          'Design tokens, component systems, and high-fidelity layout composition before code.',
      },
      {
        id: 'da-stitch',
        name: 'Google Stitch',
        logo: 'stitch',
        role: 'AI UI Generation',
        summary:
          'Translating product ideas into structured visual concepts and refined interface directions.',
      },
      {
        id: 'da-prompt',
        name: 'Prompt Engineering',
        logo: 'prompt',
        role: 'Structured AI Direction',
        summary:
          'Precise constraints, context framing, and iterative reasoning for reliable AI outputs.',
      },
      {
        id: 'da-aicode',
        name: 'AI-Assisted Development',
        logo: 'aicode',
        role: 'Augmented Engineering',
        summary:
          'Pairing human architectural judgment with AI speed to ship polished software faster.',
      },
      {
        id: 'da-uiux',
        name: 'UI/UX Design',
        logo: 'uiux',
        role: 'Experience Architecture',
        summary:
          'Visual hierarchy, micro-interactions, and accessible flows that feel effortless.',
      },
    ],
  },
  {
    id: 'learning',
    label: 'Currently Learning',
    headline: 'Hardware Frontier',
    description:
      'Expanding beyond screens into microcontrollers, sensor telemetry, and physical computing.',
    skills: [
      {
        id: 'learn-arduino',
        name: 'Arduino',
        logo: 'arduino',
        role: 'Microcontroller Prototyping',
        summary:
          'Hands-on GPIO, sensors, and real-world hardware loops bringing code into physical space.',
      },
      {
        id: 'learn-esp32',
        name: 'ESP32',
        logo: 'esp32',
        role: 'Connected Embedded Node',
        summary:
          'Wi-Fi and BLE-enabled microcontroller experiments for smart IoT telemetry.',
      },
      {
        id: 'learn-embedded',
        name: 'Embedded Systems',
        logo: 'embedded',
        role: 'Hardware-Software Bridge',
        summary:
          'Exploring firmware constraints, timing, and electronics fundamentals.',
      },
    ],
  },
] as const;
