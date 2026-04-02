/**
 * Contact information defaults.
 * Replace these placeholder values with real data before deployment.
 * Per FR-009 — contact data stored here, not hardcoded in components.
 */

import type { ContactInfo } from './types';

export const contactInfo: ContactInfo = {
  email: 'mohammedsaber43@gmail.com',
  location: 'Riyadh, Saudi Arabia',
  socialLinks: [
    {
      platform: 'github',
      url: 'https://github.com/MohammedSaberMohammed',
      label: 'GitHub',
    },
    {
      platform: 'linkedin',
      url: 'https://www.linkedin.com/in/mohammed-saber-50436b120/',
      label: 'LinkedIn',
    },
  ],
  resumeUrl: undefined, // Add URL to downloadable CV when ready
};
