/**
 * Work experience data for Mohammed Saber Mohammed.
 * Maps to orbital rings per constitution Art V §5.1.
 * Each entry represents a career era and corresponds to a Three.js orbit ring in the scene.
 */

import type { WorkExperience } from './types';

export const experience: WorkExperience[] = [
  {
    id: 'sheenvalue-freelance',
    role: 'Frontend Developer Trainee & Freelancer',
    organization: 'SheenValue / Independent',
    period: { start: '2016-01', end: '2019-12' },
    description:
      'Started as a frontend trainee at SheenValue, learning foundational web development skills, ' +
      'then transitioned to freelance work delivering client projects spanning landing pages, ' +
      'small web applications, and open-source npm utilities.',
    achievements: [
      'Published two open-source npm packages (react-infinite-scroll, protected-react-routes-generator) adopted by external developers',
      'Delivered 10+ client projects as a freelancer with full ownership of architecture, development, and deployment',
      'Built a strong foundation in React component patterns, REST API integration, and responsive CSS',
      'Gained practical experience with Git workflows, semantic versioning, and package publishing',
    ],
    technologies: [
      'JavaScript (ES6+)',
      'React',
      'HTML5',
      'CSS3',
      'SCSS',
      'npm',
      'Webpack',
      'REST APIs',
      'Git',
    ],
    orbitIndex: 0,
    prominence: 'low',
  },

  {
    id: 'tvtc',
    role: 'Frontend Developer',
    organization: 'Technical and Vocational Training Corporation (TVTC)',
    period: { start: '2019-01', end: '2020-12' },
    description:
      'Joined TVTC to develop government e-service portals, focusing on the GDPT licensing ' +
      'system and internal tooling. Worked within agile squads and contributed to the gradual ' +
      'adoption of component-driven development practices across the frontend team.',
    achievements: [
      'Led frontend development of the GDPT government licensing e-services portal, enabling digital issuance and tracking of vocational licenses',
      'Introduced reusable component patterns that reduced duplicated UI code across three separate internal applications',
      'Collaborated closely with backend teams on REST API contracts, improving data-fetching reliability',
      'Mentored two junior developers on Vue.js best practices and state management with Vuex',
    ],
    technologies: [
      'Vue.js',
      'Vuex',
      'JavaScript (ES6+)',
      'TypeScript',
      'SCSS',
      'REST APIs',
      'Git',
      'Jira',
    ],
    orbitIndex: 1,
    prominence: 'medium',
  },

  {
    id: 'tamkeen',
    role: 'Senior Frontend Engineer',
    organization: 'Tamkeen Technologies',
    period: { start: '2020-01', end: '2022-12' },
    description:
      'Elevated to senior engineer at Tamkeen, working across multiple high-profile Saudi government ' +
      'digital transformation products. Drove architectural decisions, established frontend standards, ' +
      'and contributed to three major platforms — SAIP (intellectual property), Mnar (training marketplace), ' +
      'and Tanafos (electronic procurement).',
    achievements: [
      'Architected the frontend of SAIP, the Saudi Arabian IP hub supporting MENA-wide intellectual property registration with international compliance requirements',
      'Designed and built Mnar, a KSA-wide training marketplace integrating React Native for mobile parity',
      'Delivered Tanafos, a B2B electronic procurement platform serving government and non-profit entities',
      'Established team-wide coding standards, ESLint/Prettier configurations, and CI linting gates adopted across 3 product squads',
      'Reduced time-to-feature by 30% through reusable shared component libraries and standardised API integration patterns',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Vue.js',
      'Redux',
      'Pinia',
      'MUI',
      'Vuetify',
      'React Native',
      'SCSS',
      'REST APIs',
      'Jest',
      'Webpack',
      'Azure DevOps',
    ],
    orbitIndex: 2,
    prominence: 'high',
  },

  {
    id: 'moj',
    role: 'Senior Frontend Engineer → Frontend Lead',
    organization: 'Ministry of Justice, Kingdom of Saudi Arabia',
    period: { start: '2022-01', end: 'present' },
    description:
      'Joined MoJ as a Senior Frontend Engineer and was promoted to Frontend Lead, taking responsibility ' +
      'for the technical direction of the Najiz judicial platform — a large-scale micro-frontend ecosystem ' +
      'serving 140 e-services across 177 courts nationwide. Leads 3 cross-functional squads, owns the ' +
      'shared frontend infrastructure, and drives the engineering culture around quality and performance.',
    achievements: [
      'Led frontend architecture of Najiz, the national judicial platform powering 140+ e-services for 177 courts across Saudi Arabia',
      'Introduced Module Federation-based micro-frontend architecture, enabling independent team deployments across 20+ MFE apps',
      'Delivered Najiz core-ui, a shared component library of 40+ reusable components, reducing duplicate UI code and production support tickets by 40%',
      'Promoted to Frontend Lead and currently leading 3 cross-functional squads simultaneously',
      'Established CI/CD pipeline standards including pre-merge test enforcement, improving release reliability',
      'Standardised MFE architecture documentation adopted across all frontend teams at MoJ',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Webpack Module Federation',
      'Micro-Frontends',
      'Redux Toolkit',
      'Zustand',
      'Tailwind CSS',
      'MUI',
      'Jest',
      'React Testing Library',
      'Azure DevOps',
      'Node.js',
      'Docker',
    ],
    orbitIndex: 3,
    prominence: 'featured',
  },
];
