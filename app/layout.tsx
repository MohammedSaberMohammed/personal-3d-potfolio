import type { Metadata } from 'next';
import { Syne, JetBrains_Mono } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { siteMeta } from '@/data/meta';
import { personal } from '@/data/personal';

/**
 * Syne font — display/headings per constitution Art IV §4.3
 */
const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['400', '600', '700', '800'],
  display: 'swap',
});

/**
 * JetBrains Mono — UI labels, code, metadata per constitution Art IV §4.3
 */
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  weight: ['400', '500'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: siteMeta.title,
  description: siteMeta.description,
  metadataBase: new URL(siteMeta.canonicalUrl),
  alternates: { canonical: '/' },
  keywords: [
    'frontend engineer',
    'tech lead',
    'react',
    'next.js',
    'three.js',
    'micro-frontend',
    'design systems',
    'saudi arabia',
    'mena',
    'portfolio',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteMeta.canonicalUrl,
    siteName: 'Mohammed Saber Portfolio',
    title: siteMeta.title,
    description: siteMeta.description,
    images: [{ url: siteMeta.ogImage, width: 1200, height: 630, alt: siteMeta.title }],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteMeta.title,
    description: siteMeta.description,
    images: [siteMeta.ogImage],
    ...(siteMeta.twitterHandle ? { creator: siteMeta.twitterHandle } : {}),
  },
  robots: { index: true, follow: true },
};

/** JSON-LD structured data — Person schema per T068 */
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: personal.fullName,
  jobTitle: personal.title,
  description: personal.bio,
  url: siteMeta.canonicalUrl,
  email: personal.email,
  address: { '@type': 'PostalAddress', addressLocality: personal.location },
  sameAs: personal.socialLinks.filter((l) => l.platform !== 'email').map((l) => l.url),
  knowsAbout: [
    'React',
    'TypeScript',
    'Next.js',
    'Micro-Frontend Architecture',
    'Design Systems',
    'Frontend Engineering',
    'Tech Leadership',
  ],
};

/**
 * Root layout — provides font CSS variables, metadata, and JSON-LD schema.
 * Canvas and UI layers are loaded client-side via page.tsx.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${jetbrainsMono.variable}`}>
      <head>
        {/* Preconnect to detect-gpu benchmark CDN to reduce GPU tier detection latency */}
        <link rel="preconnect" href="https://unpkg.com" crossOrigin="anonymous" />
        <Script
          id="person-jsonld"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
