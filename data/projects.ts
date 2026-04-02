/**
 * Project data for Mohammed Saber Mohammed's portfolio.
 * Each project maps to a planet in the 3D scene per constitution Art V §5.2.
 * Planet colors and scales are defined in the constitution and mirrored here.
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
      'micro-frontend ecosystem using Webpack Module Federation, the platform enables 20+ ' +
      'independently deployable frontend applications maintained by multiple cross-functional squads. ' +
      'Mohammed served as Frontend Lead, responsible for the overall MFE architecture, the shared ' +
      'Najiz core-ui component library, CI/CD pipeline standards, and technical mentorship across 3 squads.',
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
      'React Testing Library',
      'Azure DevOps',
      'Docker',
      'Node.js',
    ],
    achievements: [
      '20+ independently deployable microfrontend apps under a single Module Federation host',
      '40+ shared components in the Najiz core-ui design system library',
      '40% reduction in production support tickets following core-ui rollout',
      'CI/CD pre-merge test gates eliminating a class of production regressions',
      'Standardised MFE architecture documentation adopted ministry-wide',
    ],
    role: 'Frontend Lead — architecture, design system, CI/CD standards, 3-squad leadership',
    planetColor: '#2563eb',
    planetScale: 1.8,
    eraId: 'moj',
    projectId: '001',
    year: 2024,
    shape: 'box',
    color: '#00F0FF',
    size: 3,
  },

  {
    id: 'saip',
    slug: 'saip',
    name: 'SAIP',
    tagline:
      "Saudi Arabia's intellectual property hub serving the MENA region with international compliance.",
    description:
      "SAIP (Saudi Authority for Intellectual Property) is the Kingdom's centralised IP registration " +
      'and management platform, handling trademarks, patents, and copyrights for domestic and ' +
      'international applicants across the MENA region. The platform enforces international compliance ' +
      'standards (WIPO, Madrid Protocol) and integrates with government identity and payment infrastructure. ' +
      'Mohammed led the frontend architecture at Tamkeen Technologies, establishing component patterns, ' +
      'API integration contracts, and multilingual (Arabic/English) RTL/LTR layout support.',
    technologies: [
      'React',
      'TypeScript',
      'Redux',
      'MUI',
      'SCSS',
      'i18n / RTL',
      'REST APIs',
      'Jest',
      'Azure DevOps',
    ],
    achievements: [
      'Built a bilingual (AR/EN) RTL-aware UI supporting MENA and international applicants',
      'Delivered WIPO and Madrid Protocol compliance workflows across trademark registration flows',
      'Established reusable API-integration layer adopted across all Tamkeen product frontends',
    ],
    role: 'Senior Frontend Engineer — frontend architecture, component library, RTL/i18n',
    planetColor: '#d97706',
    planetScale: 1.2,
    eraId: 'tamkeen',
    projectId: '002',
    year: 2023,
    shape: 'sphere',
    color: '#FFD700',
    size: 2.5,
  },

  {
    id: 'mnar',
    slug: 'mnar',
    name: 'Mnar',
    tagline: 'KSA-wide training marketplace bridging web and mobile with React Native integration.',
    description:
      'Mnar is a national training marketplace connecting learners, training providers, and corporate ' +
      'clients across Saudi Arabia. The platform supports course browsing, enrolment, certification tracking, ' +
      'and corporate training programme management. Mohammed designed the web frontend and coordinated the ' +
      'shared business logic layer used by both the React web application and the React Native mobile app, ' +
      'ensuring a consistent experience across platforms.',
    technologies: [
      'React',
      'TypeScript',
      'React Native',
      'Redux',
      'SCSS',
      'REST APIs',
      'Jest',
      'Azure DevOps',
    ],
    achievements: [
      'Designed a shared business-logic layer reused across web (React) and mobile (React Native) surfaces',
      'Delivered a responsive marketplace UI supporting 100+ training providers and thousands of courses',
      'Implemented corporate training programme management flows with role-based access control',
    ],
    role: 'Senior Frontend Engineer — web UI architecture, React/React Native shared layer',
    planetColor: '#0d9488',
    planetScale: 1.1,
    eraId: 'tamkeen',
    projectId: '003',
    year: 2023,
    shape: 'torus',
    color: '#00C8A0',
    size: 2.5,
  },

  {
    id: 'tanafos',
    slug: 'tanafos',
    name: 'Tanafos',
    tagline: 'Electronic procurement platform for B2B and non-profit procurement in Saudi Arabia.',
    description:
      'Tanafos is a government-backed electronic procurement platform enabling organisations — ' +
      'both commercial B2B and non-profit entities — to publish tenders, manage supplier onboarding, ' +
      'evaluate bids, and award contracts digitally. Mohammed delivered the frontend across the supplier ' +
      'portal, admin dashboard, and tender management flows, working closely with backend teams on ' +
      'REST API contract design and data validation.',
    technologies: [
      'Vue.js',
      'TypeScript',
      'Pinia',
      'Vuetify',
      'SCSS',
      'REST APIs',
      'Jest',
      'Azure DevOps',
    ],
    achievements: [
      'Delivered supplier onboarding, bid management, and tender evaluation UIs end-to-end',
      'Implemented dynamic form validation engine supporting complex procurement rule sets',
      "Contributed to standardised frontend project scaffolding adopted across Tamkeen's Vue.js products",
    ],
    role: 'Senior Frontend Engineer — Vue.js architecture, supplier portal, admin dashboard',
    planetColor: '#ea580c',
    planetScale: 1.0,
    eraId: 'tamkeen',
    projectId: '004',
    year: 2022,
    shape: 'tetrahedron',
    color: '#FF7040',
    size: 2.2,
  },

  {
    id: 'gdpt-licenses',
    slug: 'gdpt-licenses',
    name: 'GDPT Licenses',
    tagline:
      'Government e-services portal for digital vocational license issuance and tracking at TVTC.',
    description:
      "The GDPT Licenses portal is TVTC's (Technical and Vocational Training Corporation) digital " +
      'platform for issuing, renewing, and tracking vocational training licenses across the Kingdom. ' +
      'Mohammed led the frontend development, replacing paper-based processes with a fully digital ' +
      'workflow integrating Saudi national identity verification and government payment gateways. ' +
      "The project marked Mohammed's first significant government digital transformation engagement.",
    technologies: ['Vue.js', 'Vuex', 'JavaScript (ES6+)', 'TypeScript', 'SCSS', 'REST APIs', 'Git'],
    achievements: [
      'Digitised vocational license issuance and renewal workflows, eliminating paper-based processes',
      'Integrated national identity verification (Absher) and government payment gateway',
      'Introduced reusable component patterns reducing duplicated UI code across three internal TVTC apps',
    ],
    role: 'Frontend Developer — full frontend ownership, API integration, component system',
    planetColor: '#4b7a5a',
    planetScale: 0.9,
    eraId: 'tvtc',
    projectId: '005',
    year: 2021,
    shape: 'octahedron',
    color: '#80C070',
    size: 2.0,
  },

  {
    id: 'npm-packages',
    slug: 'npm-packages',
    name: 'npm Packages',
    tagline:
      'Open-source React utilities: react-infinite-scroll and protected-react-routes-generator.',
    description:
      'During the SheenValue and freelance era, Mohammed published two open-source npm packages that ' +
      'solve common React application challenges. react-infinite-scroll provides a lightweight, ' +
      'performant infinite scrolling component for React lists and feeds. ' +
      'protected-react-routes-generator automates the creation of authentication-guarded route ' +
      'configurations, reducing boilerplate in React Router setups. Both packages are available ' +
      'on npm under the mohammedsaber profile.',
    technologies: ['React', 'JavaScript (ES6+)', 'TypeScript', 'npm', 'Webpack', 'Rollup', 'Jest'],
    achievements: [
      'Published react-infinite-scroll: a zero-dependency infinite scroll component for React',
      'Published protected-react-routes-generator: automated auth-route scaffolding for React Router',
      'Packages adopted by external developers and available on npm registry',
    ],
    role: 'Author & Maintainer — design, implementation, documentation, publishing',
    url: 'https://www.npmjs.com/~mohammedsaber',
    planetColor: '#7c3aed',
    planetScale: 0.8,
    eraId: 'sheenvalue-freelance',
    projectId: '006',
    year: 2020,
    shape: 'torusKnot',
    color: '#A060FF',
    size: 1.8,
  },
];
