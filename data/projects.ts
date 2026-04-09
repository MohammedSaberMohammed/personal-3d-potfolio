/**
 * Project data — 6 projects displayed as holographic terminals in The Forge.
 * Per constitution Art V §5.2 (non-negotiable: all 6 must be represented).
 */

import type { Project } from './types';

export const projects: Project[] = [
  {
    id: 'najiz',
    slug: 'najiz',
    name: 'Najiz',
    tagline:
      "Saudi Arabia's national judicial platform powering 140+ e-services across 177 courts.",
    description:
      "Najiz is the Ministry of Justice KSA's flagship digital platform, delivering 140 judicial " +
      'e-services — including case filing, status tracking, enforcement, and notarial services — ' +
      'to citizens and lawyers across all 177 courts in the Kingdom. Built as a large-scale ' +
      'micro-frontend ecosystem using Webpack Module Federation.',
    technologies: [
      'React',
      'TypeScript',
      'Webpack Module Federation',
      'Micro-Frontends',
      'Redux Toolkit',
      'Zustand',
      'MUI',
      'Tailwind CSS',
      'Jest',
      'Azure DevOps',
      'Docker',
    ],
    achievements: [
      '20+ independently deployable microfrontend apps',
      '40+ shared components in the Najiz core-ui library',
      '40% reduction in production support tickets',
      'CI/CD pre-merge test gates eliminating regressions',
    ],
    role: 'Frontend Lead — architecture, design system, CI/CD standards, 3-squad leadership',
    color: '#00F0FF',
    icon: '\u{2696}',
  },
  {
    id: 'saip',
    slug: 'saip',
    name: 'SAIP',
    tagline: "Saudi Arabia's intellectual property hub serving the MENA region.",
    description:
      "SAIP is the Kingdom's centralised IP registration and management platform, handling " +
      'trademarks, patents, and copyrights for domestic and international applicants. Enforces ' +
      'international compliance standards (WIPO, Madrid Protocol).',
    technologies: [
      'React',
      'TypeScript',
      'Redux',
      'MUI',
      'SCSS',
      'i18n / RTL',
      'REST APIs',
      'Azure DevOps',
    ],
    achievements: [
      'Built bilingual (AR/EN) RTL-aware UI for MENA + international applicants',
      'Delivered WIPO and Madrid Protocol compliance workflows',
      'Established reusable API-integration layer adopted across all products',
    ],
    role: 'Senior Frontend Engineer — frontend architecture, component library, RTL/i18n',
    color: '#FFD700',
    icon: '\u{1F4DC}',
  },
  {
    id: 'mnar',
    slug: 'mnar',
    name: 'Mnar',
    tagline: 'KSA-wide training marketplace bridging web and mobile.',
    description:
      'Mnar is a national training marketplace connecting learners, providers, and corporate ' +
      'clients. Supports course browsing, enrolment, certification tracking, and corporate ' +
      'training programme management across web and React Native mobile.',
    technologies: [
      'React',
      'TypeScript',
      'React Native',
      'Redux',
      'SCSS',
      'REST APIs',
      'Azure DevOps',
    ],
    achievements: [
      'Shared business-logic layer reused across web and mobile surfaces',
      'Responsive marketplace UI for 100+ training providers',
      'Corporate training programme management with RBAC',
    ],
    role: 'Senior Frontend Engineer — web UI architecture, React/React Native shared layer',
    color: '#00C8A0',
    icon: '\u{1F393}',
  },
  {
    id: 'tanafos',
    slug: 'tanafos',
    name: 'Tanafos',
    tagline: 'Electronic procurement platform for B2B and non-profit sectors.',
    description:
      'Tanafos is a government-backed electronic procurement platform enabling organisations ' +
      'to publish tenders, manage supplier onboarding, evaluate bids, and award contracts digitally.',
    technologies: ['Vue.js', 'TypeScript', 'Pinia', 'Vuetify', 'SCSS', 'REST APIs', 'Azure DevOps'],
    achievements: [
      'Delivered supplier onboarding, bid management, and tender evaluation UIs',
      'Dynamic form validation engine for complex procurement rules',
      "Standardised frontend scaffolding adopted across Tamkeen's Vue products",
    ],
    role: 'Senior Frontend Engineer — Vue.js architecture, supplier portal, admin dashboard',
    color: '#FF7040',
    icon: '\u{1F4E6}',
  },
  {
    id: 'gdpt-licenses',
    slug: 'gdpt-licenses',
    name: 'GDPT Licenses',
    tagline: 'Government e-services portal for vocational license management.',
    description:
      "TVTC's digital platform for issuing, renewing, and tracking vocational training licenses. " +
      'Replaced paper-based processes with digital workflow integrating Saudi national identity ' +
      'verification and government payment gateways.',
    technologies: ['Vue.js', 'Vuex', 'TypeScript', 'SCSS', 'REST APIs'],
    achievements: [
      'Digitised vocational license issuance eliminating paper processes',
      'Integrated Absher identity verification and government payment gateway',
      'Reusable component patterns reducing duplicate UI across 3 TVTC apps',
    ],
    role: 'Frontend Developer — full frontend ownership, API integration',
    color: '#80C070',
    icon: '\u{1F4CB}',
  },
  {
    id: 'npm-packages',
    slug: 'npm-packages',
    name: 'npm Packages',
    tagline: 'Open-source React utilities: infinite-scroll and protected-routes.',
    description:
      'Two open-source npm packages solving common React challenges: ' +
      'react-infinite-scroll (lightweight infinite scrolling) and ' +
      'protected-react-routes-generator (automated auth-guarded routes).',
    technologies: ['React', 'TypeScript', 'npm', 'Webpack', 'Rollup', 'Jest'],
    achievements: [
      'Published react-infinite-scroll: zero-dependency infinite scroll',
      'Published protected-react-routes-generator: automated auth-route scaffolding',
      'Packages adopted by external developers on npm registry',
    ],
    role: 'Author & Maintainer — design, implementation, documentation, publishing',
    url: 'https://www.npmjs.com/~mohammedsaber',
    color: '#A060FF',
    icon: '\u{1F4E6}',
  },
];

/** Quick lookup by project ID/slug */
export const projectMap = new Map(projects.map((p) => [p.id, p]));
