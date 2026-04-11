export interface Project {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  role: string;
  color: string;
  technologies: string[];
  achievements: string[];
  metrics?: { value: number; suffix?: string; label: string }[];
}

export const projects: Project[] = [
  {
    id: 'najiz',
    slug: 'najiz',
    name: 'Najiz',
    tagline:
      "Saudi Arabia's national judicial platform powering 140+ e-services across 177 courts.",
    role: 'Frontend Lead — architecture, design system, CI/CD standards, 3-squad leadership',
    color: '#4ADE80',
    technologies: [
      'React',
      'TypeScript',
      'Webpack Module Federation',
      'Micro-Frontends',
      'Redux Toolkit',
      'Zustand',
      'Storybook',
      'Jest',
      'CI/CD',
    ],
    achievements: [
      'Architected micro-frontend ecosystem adopted across 3 squads',
      'Built shared component library used by 140+ e-services',
      'Reduced support tickets 40% through design system standardization',
    ],
    metrics: [
      { value: 140, suffix: '+', label: 'E-Services' },
      { value: 40, suffix: '%', label: 'Ticket Reduction' },
    ],
  },
  {
    id: 'saip',
    slug: 'saip',
    name: 'SAIP',
    tagline: "Saudi Arabia's intellectual property hub serving the MENA region.",
    role: 'Senior Frontend Engineer — frontend architecture, component library, RTL/i18n',
    color: '#67E8F9',
    technologies: ['React', 'TypeScript', 'Redux', 'MUI', 'SCSS', 'i18n / RTL'],
    achievements: [
      'Built accessible component library with full RTL support',
      'Achieved 100% WIPO compliance across all interfaces',
      'Implemented bilingual (AR/EN) seamless switching',
    ],
    metrics: [
      { value: 2, label: 'Languages' },
      { value: 100, suffix: '%', label: 'WIPO Compliant' },
    ],
  },
  {
    id: 'mnar',
    slug: 'mnar',
    name: 'Mnar',
    tagline: 'KSA-wide training marketplace bridging web and mobile.',
    role: 'Senior Frontend Engineer — web UI architecture, React/React Native shared layer',
    color: '#C084FC',
    technologies: ['React', 'TypeScript', 'React Native', 'Redux', 'SCSS', 'REST APIs'],
    achievements: [
      'Shared 60% of business logic between web and mobile',
      'Designed unified architecture serving 100+ training providers',
    ],
    metrics: [
      { value: 100, suffix: '+', label: 'Providers' },
      { value: 2, label: 'Platforms' },
    ],
  },
  {
    id: 'tanafos',
    slug: 'tanafos',
    name: 'Tanafos',
    tagline: 'Electronic procurement platform for B2B and non-profit sectors.',
    role: 'Senior Frontend Engineer — Vue.js architecture, supplier portal, admin dashboard',
    color: '#FCD34D',
    technologies: ['Vue.js', 'TypeScript', 'Pinia', 'Vuetify', 'SCSS', 'REST APIs'],
    achievements: [
      'Architected supplier portal with real-time bidding',
      'Built 5+ procurement modules from scratch',
    ],
    metrics: [{ value: 5, suffix: '+', label: 'Modules' }],
  },
  {
    id: 'gdpt-licenses',
    slug: 'gdpt-licenses',
    name: 'GDPT Licenses',
    tagline: 'Government e-services portal for vocational license management.',
    role: 'Frontend Developer — full frontend ownership, API integration',
    color: '#F9A8D4',
    technologies: ['Vue.js', 'Vuex', 'TypeScript', 'SCSS', 'REST APIs'],
    achievements: [
      'Sole frontend developer delivering 3 TVTC applications',
      'Integrated complex government API workflows',
    ],
    metrics: [{ value: 3, label: 'TVTC Apps' }],
  },
  {
    id: 'npm-packages',
    slug: 'npm-packages',
    name: 'npm Packages',
    tagline: 'Open-source React utilities: infinite-scroll and protected-routes.',
    role: 'Author & Maintainer — design, implementation, documentation, publishing',
    color: '#7DD3FC',
    technologies: ['React', 'TypeScript', 'npm', 'Webpack', 'Rollup', 'Jest'],
    achievements: [
      'Published 2 open-source packages to npm registry',
      'Full test coverage with Jest',
    ],
    metrics: [{ value: 2, label: 'Packages' }],
  },
];
