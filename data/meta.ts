/**
 * Site metadata for SEO, OG tags, and structured data.
 * Per data-model.md SiteMeta entity.
 */

import type { SiteMeta } from './types';

export const siteMeta: SiteMeta = {
  title: 'Mohammed Saber — Senior Frontend Engineer & Tech Lead',
  description:
    'Cinematic 3D portfolio of Mohammed Saber Mohammed — Senior Frontend Engineer and Tech Lead at Ministry of Justice KSA. 8+ years building elite-tier web experiences.',
  canonicalUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://mohammedsaber.dev',
  ogImage: '/og-image.png',
  twitterHandle: '@mohammedsaber',
};
