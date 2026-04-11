export interface ExperienceEntry {
  company: string;
  role: string;
  period: string;
  achievements: string[];
  current?: boolean;
}

export const experience: ExperienceEntry[] = [
  {
    company: 'Ministry of Justice',
    role: 'Senior Frontend Engineer & Tech Lead',
    period: '2021 → Present',
    achievements: [
      'Leading 3 frontend squads across micro-frontend ecosystem',
      'Architected shared component library adopted by 140+ services',
      'Established CI/CD standards and code review culture',
    ],
    current: true,
  },
  {
    company: 'SAIP',
    role: 'Senior Frontend Engineer',
    period: '2020 → 2021',
    achievements: [
      'Built shared component library with full RTL support',
      'Achieved 100% WIPO compliance across interfaces',
    ],
  },
  {
    company: 'Mnar',
    role: 'Senior Frontend Engineer',
    period: '2019 → 2020',
    achievements: [
      'Bridged web and React Native with shared architecture',
      'Served 100+ training providers on unified platform',
    ],
  },
  {
    company: 'SheenValue / Independent',
    role: 'Frontend Developer & Freelancer',
    period: '2016 → 2019',
    achievements: [
      'Built foundations across Vue.js and React ecosystems',
      'Delivered multiple client projects end-to-end',
    ],
  },
];
