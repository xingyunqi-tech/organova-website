'use client';

import { useState } from 'react';
import { NewsCard } from '@/components/NewsCard';
import { NEWS_CATEGORIES, NEWS_ITEMS, type NewsCategory } from './_lib/items';
import styles from './list.module.scss';

const TAB_LABELS: Record<NewsCategory, string> = {
  'Company News': 'Company News',
  'Research Insight': 'Research Insights',
  Event: 'Events',
};

export default function NewsList() {
  const [category, setCategory] = useState<NewsCategory | 'all'>('all');
  const items =
    category === 'all'
      ? NEWS_ITEMS
      : NEWS_ITEMS.filter((item) => item.category === category);

  return (
    <section className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.inner}>
          <h1 className={styles.title}>News &amp; Insights</h1>
          <p className={styles.intro}>
            Company updates, research insights, and events from OrgaNova.
          </p>
        </div>
      </div>
      <div className={`${styles.inner} ${styles.body}`}>
        <div
          aria-label="News categories"
          className={styles.tabs}
          role="tablist"
        >
          {(['all', ...NEWS_CATEGORIES] as const).map((id) => (
            <button
              aria-selected={category === id}
              className={category === id ? styles.tabActive : undefined}
              key={id}
              onClick={() => setCategory(id)}
              role="tab"
              type="button"
            >
              {id === 'all' ? 'All' : TAB_LABELS[id]}
            </button>
          ))}
        </div>
        <div className={styles.grid}>
          {items.map((item) => (
            <NewsCard key={item.id} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
