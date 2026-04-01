/**
 * Entry point for the portfolio.
 * Server Component that dynamically imports PortfolioShell (client-side only).
 * Per research.md R4 (Next.js + R3F integration pattern).
 *
 * PortfolioShell handles WebGL detection, loading state, and renders
 * either the 3D Universe canvas or the 2D fallback portfolio.
 */

import dynamic from 'next/dynamic';
import LoadingScreen from '@/components/ui/LoadingScreen';

const PortfolioShell = dynamic(() => import('@/components/ui/PortfolioShell'), {
  ssr: false,
  loading: () => <LoadingScreen />,
});

export default function Home() {
  return <PortfolioShell />;
}
