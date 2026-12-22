import type { Metadata } from 'next';
import { Catalog } from './_components/catalog';
import { CATEGORIES, type CategoryId } from './_lib/products';

export const metadata: Metadata = {
  title: 'Products & Biobank',
  description:
    'Browse OrgaNova human biospecimens, tissue microarrays, TMA equipment, organoid models, and organoid reagents, and request a quote for your study.',
};

export default async function BiobankPage({
  searchParams,
}: {
  searchParams: Promise<{
    category?: string | string[];
    status?: string | string[];
  }>;
}) {
  const { category, status } = await searchParams;
  const initialCategory = CATEGORIES.some(({ id }) => id === category)
    ? (category as CategoryId)
    : 'all';

  const initialStatus =
    status === 'normal' || status === 'disease' ? status : undefined;

  // 从导航下拉切换类目时用 key 重置目录的筛选状态
  return (
    <Catalog
      initialCategory={initialCategory}
      initialStatus={initialStatus}
      key={`${initialCategory}-${initialStatus ?? 'any'}`}
    />
  );
}
