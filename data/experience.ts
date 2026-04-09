/**
 * Work experience — 4 career entries displayed as data pillars in The Archive.
 * Per constitution Art V §5.1. Past in cool blue, current pulses magenta.
 */

import type { WorkExperience } from './types';

export const experience: WorkExperience[] = [
  {
    id: 'sheenvalue-freelance',
    company: 'SheenValue / Independent',
    role: 'Frontend Developer Trainee & Freelancer',
    period: { start: '2016', end: '2019' },
    location: 'Saudi Arabia',
    description:
      'Started as a frontend trainee at SheenValue, then transitioned to freelance work ' +
      'delivering client projects and open-source npm utilities.',
    achievements: [
      'Published 2 open-source npm packages adopted by external developers',
      'Delivered 10+ client projects with full architecture ownership',
      'Built foundation in React patterns, REST API integration, responsive CSS',
    ],
    technologies: ['JavaScript', 'React', 'HTML5', 'CSS3', 'SCSS', 'npm', 'Webpack'],
    isCurrent: false,
    color: '#4488CC',
  },
  {
    id: 'tvtc',
    company: 'Technical and Vocational Training Corporation (TVTC)',
    role: 'Frontend Developer',
    period: { start: '2019', end: '2020' },
    location: 'Saudi Arabia',
    description:
      'Developed government e-service portals, focusing on the GDPT licensing system. ' +
      'Contributed to component-driven development practices across the frontend team.',
    achievements: [
      'Led frontend of GDPT government licensing e-services portal',
      'Introduced reusable components reducing duplicate UI across 3 apps',
      'Mentored 2 junior developers on Vue.js best practices',
    ],
    technologies: ['Vue.js', 'Vuex', 'TypeScript', 'SCSS', 'REST APIs'],
    isCurrent: false,
    color: '#5599DD',
  },
  {
    id: 'tamkeen',
    company: 'Tamkeen Technologies',
    role: 'Senior Frontend Engineer',
    period: { start: '2020', end: '2022' },
    location: 'Saudi Arabia',
    description:
      'Drove architectural decisions across 3 major government platforms — SAIP, Mnar, and Tanafos. ' +
      'Established frontend standards and shared component libraries.',
    achievements: [
      'Architected SAIP — the Saudi IP hub with MENA-wide compliance',
      'Built Mnar training marketplace with React Native mobile parity',
      'Delivered Tanafos electronic procurement platform',
      'Reduced time-to-feature by 30% via shared libraries',
    ],
    technologies: ['React', 'TypeScript', 'Vue.js', 'Redux', 'MUI', 'React Native'],
    isCurrent: false,
    color: '#66AAEE',
  },
  {
    id: 'moj-ksa',
    company: 'Ministry of Justice, Kingdom of Saudi Arabia',
    role: 'Senior Frontend Engineer \u2192 Frontend Lead',
    period: { start: '2022', end: 'Present' },
    location: 'Riyadh, Saudi Arabia',
    description:
      'Frontend Lead for Najiz — a large-scale micro-frontend ecosystem serving 140 e-services ' +
      'across 177 courts. Leading 3 cross-functional squads, owning shared frontend infrastructure.',
    achievements: [
      'Led architecture of Najiz: 140+ e-services, 177 courts, 20+ MFE apps',
      'Delivered core-ui library: 40+ components, 40% ticket reduction',
      'Promoted to Frontend Lead — leading 3 squads simultaneously',
      'Established CI/CD standards and MFE architecture documentation',
    ],
    technologies: [
      'React',
      'Vue 3',
      'TypeScript',
      'Micro-Frontends',
      'Module Federation',
      'Azure DevOps',
    ],
    isCurrent: true,
    color: '#FF00E5',
  },
];

/** Quick lookup by experience ID */
export const experienceMap = new Map(experience.map((e) => [e.id, e]));
