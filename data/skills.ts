/**
 * Skill group data for Mohammed Saber Mohammed.
 * Maps to nebula clusters in the 3D scene per constitution Art V §5.3.
 * Each SkillGroup corresponds to a nebula cloud positioned at near/mid/far depth.
 */

import type { SkillGroup } from './types';

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend-core',
    name: 'Frontend Core',
    color: '#00d4ff',
    nebulaPosition: 'near',
    skills: [
      { name: 'TypeScript', level: 'master', yearsOfExperience: 5 },
      { name: 'JavaScript (ES6+)', level: 'master', yearsOfExperience: 8 },
      { name: 'React', level: 'master', yearsOfExperience: 7 },
      { name: 'Next.js', level: 'expert', yearsOfExperience: 3 },
      { name: 'Vue.js', level: 'expert', yearsOfExperience: 4 },
      { name: 'HTML5 / Semantic Web', level: 'master', yearsOfExperience: 8 },
      { name: 'CSS3 / Animations', level: 'expert', yearsOfExperience: 8 },
    ],
  },

  {
    id: 'state-management',
    name: 'State Management',
    color: '#7c3aed',
    nebulaPosition: 'near',
    skills: [
      { name: 'Redux Toolkit', level: 'master', yearsOfExperience: 5 },
      { name: 'Zustand', level: 'expert', yearsOfExperience: 2 },
      { name: 'Jotai', level: 'proficient', yearsOfExperience: 1 },
      { name: 'Pinia', level: 'expert', yearsOfExperience: 2 },
      { name: 'Vuex', level: 'expert', yearsOfExperience: 3 },
      { name: 'React Query / TanStack Query', level: 'expert', yearsOfExperience: 3 },
    ],
  },

  {
    id: 'architecture',
    name: 'Architecture & Systems',
    color: '#10b981',
    nebulaPosition: 'near',
    skills: [
      { name: 'Micro-Frontend Architecture', level: 'master', yearsOfExperience: 3 },
      { name: 'Webpack Module Federation', level: 'master', yearsOfExperience: 3 },
      { name: 'Design Systems', level: 'master', yearsOfExperience: 4 },
      { name: 'Component Libraries', level: 'master', yearsOfExperience: 5 },
      { name: 'Monorepo (Nx / Turborepo)', level: 'expert', yearsOfExperience: 2 },
      { name: 'CI/CD Pipelines', level: 'expert', yearsOfExperience: 4 },
      { name: 'Azure DevOps', level: 'expert', yearsOfExperience: 4 },
    ],
  },

  {
    id: 'styling',
    name: 'Styling & UI Frameworks',
    color: '#00d4ff',
    nebulaPosition: 'mid',
    skills: [
      { name: 'SCSS / Sass', level: 'master', yearsOfExperience: 7 },
      { name: 'Tailwind CSS', level: 'expert', yearsOfExperience: 3 },
      { name: 'MUI (Material UI)', level: 'master', yearsOfExperience: 4 },
      { name: 'Vuetify', level: 'expert', yearsOfExperience: 3 },
      { name: 'Quasar', level: 'proficient', yearsOfExperience: 1 },
      { name: 'CSS-in-JS (styled-components)', level: 'expert', yearsOfExperience: 3 },
      { name: 'RTL / Bidirectional Layouts', level: 'expert', yearsOfExperience: 4 },
    ],
  },

  {
    id: 'backend-awareness',
    name: 'Backend Awareness',
    color: '#4a6080',
    nebulaPosition: 'far',
    skills: [
      { name: 'Node.js', level: 'proficient', yearsOfExperience: 4 },
      { name: 'Express.js', level: 'proficient', yearsOfExperience: 3 },
      { name: 'MongoDB', level: 'proficient', yearsOfExperience: 2 },
      { name: '.NET / C#', level: 'learning', yearsOfExperience: 1 },
      { name: 'Entity Framework', level: 'learning', yearsOfExperience: 1 },
      { name: 'REST API Design', level: 'expert', yearsOfExperience: 7 },
      { name: 'GraphQL', level: 'proficient', yearsOfExperience: 2 },
    ],
  },

  {
    id: 'performance',
    name: 'Performance & Quality',
    color: '#10b981',
    nebulaPosition: 'mid',
    skills: [
      { name: 'Core Web Vitals', level: 'expert', yearsOfExperience: 3 },
      { name: 'Bundle Optimization', level: 'expert', yearsOfExperience: 4 },
      { name: 'Code Splitting / Lazy Loading', level: 'master', yearsOfExperience: 5 },
      { name: 'PWA', level: 'proficient', yearsOfExperience: 2 },
      { name: 'Jest / Unit Testing', level: 'expert', yearsOfExperience: 5 },
      { name: 'React Testing Library', level: 'expert', yearsOfExperience: 4 },
      { name: 'Web Accessibility (WCAG)', level: 'expert', yearsOfExperience: 4 },
    ],
  },

  {
    id: 'leadership',
    name: 'Leadership & Collaboration',
    color: '#7c3aed',
    nebulaPosition: 'near',
    skills: [
      { name: 'Technical Leadership', level: 'expert', yearsOfExperience: 3 },
      { name: 'Squad Lead (3 squads)', level: 'expert', yearsOfExperience: 2 },
      { name: 'Developer Mentoring', level: 'expert', yearsOfExperience: 4 },
      { name: 'Code Review', level: 'master', yearsOfExperience: 6 },
      { name: 'Stakeholder Management', level: 'expert', yearsOfExperience: 3 },
      { name: 'Agile / Scrum', level: 'expert', yearsOfExperience: 6 },
      { name: 'Architecture Documentation', level: 'expert', yearsOfExperience: 3 },
    ],
  },
];
