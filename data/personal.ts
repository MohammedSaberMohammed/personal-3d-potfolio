/**
 * Personal information data for Mohammed Saber Mohammed.
 * Per constitution Art V and data-model.md — all content in /data/ files.
 */

import type { PersonalInfo } from './types';

export const personal: PersonalInfo = {
  fullName: 'Mohammed Saber Mohammed',
  title: 'Senior Frontend Engineer & Tech Lead',
  tagline:
    'Architecting elite-tier web experiences at the intersection of engineering and creativity.',
  email: 'contact@mohammedsaber.dev',
  location: 'Riyadh, Saudi Arabia',
  bio:
    'Senior Frontend Engineer and Tech Lead with 8+ years of experience building large-scale web platforms. ' +
    'Currently leading 3 cross-functional squads at the Ministry of Justice KSA, architecting micro-frontend ' +
    'systems, design systems, and government digital services used by millions of citizens.',
  socialLinks: [
    {
      platform: 'github',
      url: 'https://github.com/mohammedsaber',
      label: 'GitHub Profile',
    },
    {
      platform: 'linkedin',
      url: 'https://linkedin.com/in/mohammedsaber',
      label: 'LinkedIn Profile',
    },
    {
      platform: 'email',
      url: 'mailto:contact@mohammedsaber.dev',
      label: 'Send Email',
    },
  ],
};
