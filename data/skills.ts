export interface SkillCategory {
  name: string;
  items: string[];
}

export const skills: SkillCategory[] = [
  { name: 'Core', items: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'JavaScript ES6+'] },
  { name: 'Architecture', items: ['Micro-Frontends', 'Shared Libraries', 'Design Systems'] },
  { name: 'Tooling', items: ['Webpack', 'Vite', 'Gulp', 'GSAP', 'Storybook'] },
  {
    name: 'Leadership',
    items: ['Tech Lead', 'Code Reviews', 'Mentoring', 'Cross-team Architecture', 'CI/CD Standards'],
  },
];
