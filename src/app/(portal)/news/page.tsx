import type { Metadata } from 'next';
import NewsList from './list';

export const metadata: Metadata = {
  title: 'News & Insights',
  description: 'Company updates, research insights, and events from OrgaNova.',
};

export default function NewsPage() {
  return <NewsList />;
}
