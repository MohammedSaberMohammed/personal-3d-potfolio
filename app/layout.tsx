import type { Metadata } from 'next';
import { Orbitron, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
  weight: ['400', '700', '900'],
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  weight: ['300', '400', '500', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Mohammed Saber — Senior Frontend Engineer & Tech Lead',
  description:
    'Senior Frontend Engineer & Tech Lead. Building scalable frontend systems that power government platforms across Saudi Arabia.',
  openGraph: {
    title: 'Mohammed Saber — Senior Frontend Engineer & Tech Lead',
    description: 'Senior Frontend Engineer & Tech Lead building scalable frontend systems.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${orbitron.variable} ${jetbrains.variable}`}>
      <body className="bg-void text-text antialiased">{children}</body>
    </html>
  );
}
