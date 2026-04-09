/**
 * Entry point for the Neon District cyberpunk portfolio.
 * Server Component that dynamically imports the game shell (client-only).
 * Shows LoadingScreen while R3F initializes.
 */

import dynamic from 'next/dynamic';
import LoadingScreen from '@/components/ui/LoadingScreen';

const NeonDistrictShell = dynamic(() => import('@/components/ui/NeonDistrictShell'), {
  ssr: false,
  loading: () => <LoadingScreen />,
});

export default function Home() {
  return <NeonDistrictShell />;
}
