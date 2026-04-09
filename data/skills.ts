/**
 * Skill groups — 7 clusters displayed as floating neon nodes in The Mainframe.
 * Per constitution Art V §5.3. Proficiency 1-10 drives node size/brightness.
 */

import type { SkillGroup } from './types';

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend-core',
    name: 'Frontend Core',
    skills: [
      { name: 'TypeScript', proficiency: 9, years: 5 },
      { name: 'JavaScript (ES6+)', proficiency: 10, years: 8 },
      { name: 'React', proficiency: 10, years: 7 },
      { name: 'Next.js', proficiency: 8, years: 3 },
      { name: 'Vue.js', proficiency: 8, years: 4 },
      { name: 'HTML5', proficiency: 10, years: 8 },
      { name: 'CSS3', proficiency: 9, years: 8 },
    ],
  },
  {
    id: 'state-management',
    name: 'State Management',
    skills: [
      { name: 'Redux Toolkit', proficiency: 9, years: 5 },
      { name: 'Zustand', proficiency: 8, years: 2 },
      { name: 'Jotai', proficiency: 6, years: 1 },
      { name: 'Pinia', proficiency: 8, years: 2 },
      { name: 'Vuex', proficiency: 8, years: 3 },
      { name: 'React Query', proficiency: 8, years: 3 },
    ],
  },
  {
    id: 'architecture',
    name: 'Architecture & Systems',
    skills: [
      { name: 'Micro-Frontends', proficiency: 10, years: 3 },
      { name: 'Module Federation', proficiency: 10, years: 3 },
      { name: 'Design Systems', proficiency: 9, years: 4 },
      { name: 'Component Libraries', proficiency: 10, years: 5 },
      { name: 'Monorepo (Nx/Turbo)', proficiency: 7, years: 2 },
      { name: 'CI/CD Pipelines', proficiency: 8, years: 4 },
    ],
  },
  {
    id: 'styling',
    name: 'Styling & UI Frameworks',
    skills: [
      { name: 'SCSS / Sass', proficiency: 9, years: 7 },
      { name: 'Tailwind CSS', proficiency: 8, years: 3 },
      { name: 'MUI', proficiency: 9, years: 4 },
      { name: 'Vuetify', proficiency: 8, years: 3 },
      { name: 'RTL / Bidi Layouts', proficiency: 8, years: 4 },
    ],
  },
  {
    id: 'backend-awareness',
    name: 'Backend Awareness',
    skills: [
      { name: 'Node.js', proficiency: 6, years: 4 },
      { name: 'Express.js', proficiency: 6, years: 3 },
      { name: 'MongoDB', proficiency: 5, years: 2 },
      { name: 'REST API Design', proficiency: 8, years: 7 },
      { name: 'GraphQL', proficiency: 6, years: 2 },
    ],
  },
  {
    id: 'performance',
    name: 'Performance & Quality',
    skills: [
      { name: 'Core Web Vitals', proficiency: 8, years: 3 },
      { name: 'Bundle Optimization', proficiency: 8, years: 4 },
      { name: 'Code Splitting', proficiency: 9, years: 5 },
      { name: 'Jest / Testing', proficiency: 8, years: 5 },
      { name: 'WCAG Accessibility', proficiency: 8, years: 4 },
    ],
  },
  {
    id: 'leadership',
    name: 'Leadership & Collaboration',
    skills: [
      { name: 'Technical Leadership', proficiency: 8, years: 3 },
      { name: 'Squad Lead (3 squads)', proficiency: 9, years: 2 },
      { name: 'Developer Mentoring', proficiency: 8, years: 4 },
      { name: 'Code Review', proficiency: 9, years: 6 },
      { name: 'Stakeholder Management', proficiency: 8, years: 3 },
      { name: 'Agile / Scrum', proficiency: 8, years: 6 },
    ],
  },
];

/** Quick lookup by skill group ID */
export const skillGroupMap = new Map(skillGroups.map((g) => [g.id, g]));
