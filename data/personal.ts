/**
 * Personal information data for Mohammed Saber Mohammed.
 * Per constitution Art V and data-model.md — all content in /data/ files.
 */

import type { PersonalInfo } from './types';

export const personal: PersonalInfo = {
  fullName: 'Mohammed Saber Mohammed',
  title: 'Tech Lead engineer',
  tagline:
    'Architecting elite-tier web experiences at the intersection of engineering and creativity.',
  email: 'mohammedsaber43@gmail.com',
  location: 'Riyadh, Saudi Arabia',
  bio:
    'Senior Frontend Engineer and Tech Lead with 9+ years of experience building large-scale web platforms. ' +
    'Currently leading 3 cross-functional squads at the Ministry of Justice KSA, architecting micro-frontend ' +
    'systems, design systems, and government digital services used by millions of citizens.',
  socialLinks: [
    {
      platform: 'github',
      url: 'https://github.com/MohammedSaberMohammed?tab=repositories',
      label: 'GitHub',
    },
    {
      platform: 'linkedin',
      url: 'https://www.linkedin.com/in/mohammed-saber-50436b120/',
      label: 'LinkedIn',
    },
    {
      platform: 'email',
      url: 'mailto:mohammedsaber43@gmail.com',
      label: 'Send Email',
    },
  ],
};
