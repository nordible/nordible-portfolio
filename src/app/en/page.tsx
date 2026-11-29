import type { Metadata } from 'next';
import HomePageView from '@/components/HomePageView';

export const metadata: Metadata = {
  title: 'Nordible Technologies | Technology & Marketing Partner',
  description:
    'AI-native technology and marketing partner in Frankfurt & Rhine-Main. Custom software, AI agents, and data-driven marketing.',
  alternates: {
    canonical: '/en',
  },
};

export default function EnHomePage() {
  return <HomePageView lang="en" />;
}
