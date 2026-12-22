import type { Metadata } from 'next';
import { api, HydrateClient } from '@/lib/trpc/server';
import AboutView from './index';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'OrgaNova Bio develops human biospecimens into research-ready tissue products and carries their biological value forward through tissue analysis, spatial biology, and functional models.',
};

export default async function AboutPage() {
  await Promise.all([api.team.list.prefetch()]);
  return (
    <HydrateClient>
      <AboutView />
    </HydrateClient>
  );
}
