'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { NewsCard } from '@/components/NewsCard';
import { NEWS_ITEMS } from '../../news/_lib/items';
import styles from './index.module.scss';

const AUTO_ADVANCE_MS = 6000;

export default function NewsInsights() {
  const track = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [edge, setEdge] = useState({ start: true, end: false });
  const items = NEWS_ITEMS.slice(0, 6);

  const step = (direction: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const distance = card ? card.offsetWidth + 24 : el.clientWidth;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    // 自动切换到末尾后回到开头，手动操作则停在两端
    if (direction === 1 && atEnd) el.scrollTo({ left: 0, behavior: 'smooth' });
    else el.scrollBy({ left: direction * distance, behavior: 'smooth' });
  };

  const syncEdge = () => {
    const el = track.current;
    if (!el) return;
    setEdge({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    });
  };

  // 缓慢自动切换；鼠标悬停或键盘聚焦时暂停
  // biome-ignore lint/correctness/useExhaustiveDependencies: step 只读取 ref
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => step(1), AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section
      aria-labelledby="home-news-title"
      className={styles.section}
      onBlur={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className={styles.header}>
        <h2 className={styles.heading} id="home-news-title">
          NEWS &amp; INSIGHTS
        </h2>
        <div className={styles.headerActions}>
          <Link className={styles.viewAll} href="/news">
            View All News &amp; Insights <span aria-hidden="true">→</span>
          </Link>
          <div className={styles.arrows}>
            <button
              aria-label="Previous news"
              disabled={edge.start}
              onClick={() => step(-1)}
              type="button"
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              aria-label="Next news"
              disabled={edge.end}
              onClick={() => step(1)}
              type="button"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
      <div className={styles.track} onScroll={syncEdge} ref={track}>
        {items.map((item) => (
          <NewsCard className={styles.slide} key={item.id} {...item} />
        ))}
      </div>
    </section>
  );
}
