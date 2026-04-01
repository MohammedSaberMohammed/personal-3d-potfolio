/**
 * Quantified achievement data for Mohammed Saber Mohammed.
 * Per constitution Art V §5.4 and §5.5 — all claims must be evidence-driven with metrics.
 * Used by AchievementBadge components and the hero overlay section.
 */

import type { Achievement } from './types';

export const achievements: Achievement[] = [
  {
    id: 'ticket-reduction',
    metric: '40%',
    label: 'Reduction in production support tickets',
    context:
      'Achieved at MoJ by shipping the Najiz core-ui shared component library — ' +
      'consolidating 40+ reusable components and removing inconsistent UI implementations ' +
      'across the 20+ microfrontend apps under the Najiz platform.',
    eraId: 'moj',
  },

  {
    id: 'squads-led',
    metric: '3',
    label: 'Cross-functional squads led simultaneously',
    context:
      'Currently leading 3 cross-functional squads at the Ministry of Justice KSA as Frontend Lead, ' +
      'spanning product engineering, design system, and platform infrastructure tracks.',
    eraId: 'moj',
  },

  {
    id: 'microfrontend-apps',
    metric: '20+',
    label: 'Microfrontend apps under Najiz platform',
    context:
      'The Najiz judicial platform serves 140 e-services across 177 courts nationwide. ' +
      'Each microfrontend is independently deployable via Webpack Module Federation, ' +
      'enabling team autonomy and faster release cycles.',
    projectId: 'najiz',
    eraId: 'moj',
  },

  {
    id: 'shared-components',
    metric: '40+',
    label: 'Shared components in Najiz core-ui',
    context:
      'Designed and shipped the Najiz core-ui design-system package — a library of 40+ ' +
      'fully accessible, TypeScript-typed React components consumed by all MoJ frontend teams. ' +
      'Includes form primitives, data tables, navigation, and feedback components.',
    projectId: 'najiz',
    eraId: 'moj',
  },

  {
    id: 'cicd-reliability',
    metric: '↑',
    label: 'Enhanced CI/CD pipeline reliability',
    context:
      'Established pre-merge test enforcement gates in Azure DevOps pipelines at MoJ, ' +
      'ensuring all feature branches pass unit and integration tests before merging. ' +
      'Eliminated a class of regressions that previously reached production.',
    eraId: 'moj',
  },

  {
    id: 'mfe-architecture',
    metric: '✓',
    label: 'Standardized MFE architecture adopted',
    context:
      'Authored and evangelised the MoJ Micro-Frontend Architecture Standard — ' +
      'a shared playbook for module boundaries, host/remote contracts, shared dependency management, ' +
      'and inter-app communication. Adopted by all frontend teams across the ministry.',
    eraId: 'moj',
  },
];
