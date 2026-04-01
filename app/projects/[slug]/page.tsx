/**
 * Deep-link page for project detail.
 * Loads the main scene and auto-opens the project modal via PortfolioShell.
 * Per contracts/url-routes.md.
 *
 * Valid slugs: najiz, saip, mnar, tanafos, gdpt-licenses, npm-packages
 */

import { notFound } from 'next/navigation';
import dynamic from 'next/dynamic';
import LoadingScreen from '@/components/ui/LoadingScreen';

const VALID_SLUGS = ['najiz', 'saip', 'mnar', 'tanafos', 'gdpt-licenses', 'npm-packages'] as const;
type ValidSlug = (typeof VALID_SLUGS)[number];

const PortfolioShell = dynamic(() => import('@/components/ui/PortfolioShell'), {
  ssr: false,
  loading: () => <LoadingScreen />,
});

interface ProjectPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return VALID_SLUGS.map((slug) => ({ slug }));
}

export default function ProjectPage({ params }: ProjectPageProps) {
  if (!VALID_SLUGS.includes(params.slug as ValidSlug)) {
    notFound();
  }

  return <PortfolioShell initialProjectSlug={params.slug} />;
}
