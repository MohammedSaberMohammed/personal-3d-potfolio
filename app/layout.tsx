import type { Metadata } from 'next';
import { Orbitron, JetBrains_Mono, Exo_2 } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { siteMeta } from '@/data/meta';
import { personal } from '@/data/personal';

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  weight: ['400', '500'],
  display: 'swap',
});

const exo2 = Exo_2({
  subsets: ['latin'],
  variable: '--font-exo2',
  weight: ['300', '400', '500', '600', '700'],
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
    '3d portfolio',
    'cyberpunk',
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${jetbrainsMono.variable} ${exo2.variable}`}>
      <head>
        <link rel="preconnect" href="https://unpkg.com" crossOrigin="anonymous" />
        <Script
          id="person-jsonld"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {/* Easter egg: DevTools console message */}
        <Script
          id="devtools-easter-egg"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              console.log('%c\\n  _   _                    ____  _     _        _      _   \\n | \\\\ | | ___  ___  _ __  |  _ \\\\(_)___| |_ _ __(_) ___| |_ \\n |  \\\\| |/ _ \\\\/ _ \\\\| \\'_ \\\\ | | | | / __| __| \\'__| |/ __| __|\\n | |\\\\  |  __/ (_) | | | || |_| | \\\\__ \\\\ |_| |  | | (__| |_ \\n |_| \\\\_|\\\\___|\\\\___/|_| |_||____/|_|___/\\\\__|_|  |_|\\\\___|\\\\__|\\n', 'color: #00F0FF; font-family: monospace;');
              console.log('%c You found the DevTools easter egg! 🥚', 'color: #FFB800; font-size: 14px;');
              console.log('%c Built by Mohammed Saber — Senior Frontend Engineer & Tech Lead', 'color: #FF00E5;');
              console.log('%c https://mohammedsaber.dev', 'color: #00F0FF;');
            `,
          }}
        />
      </head>
      <body className="bg-void text-text-primary font-exo">{children}</body>
    </html>
  );
}
