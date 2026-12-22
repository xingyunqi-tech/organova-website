import type { Metadata } from 'next';
import HomeView from './_home';

export const metadata: Metadata = {
  title: 'Home',
  description:
    'OrgaNova connects human tissue, molecular and spatial analysis, functional organoid models, and preclinical research to advance translational insight.',
};

export default function HomePage() {
  return <HomeView />;
}
