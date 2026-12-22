'use client';

import { type FormEvent, useMemo, useRef, useState } from 'react';
import { ArrowButton } from '@/components/ArrowButton';
import {
  CATEGORIES,
  type CategoryId,
  FACETS,
  type FacetKey,
  FIXED_OPTIONS,
  PRODUCTS,
  type Product,
} from '../../_lib/products';
import { Icon } from '../icons';
import { useInquiry } from '../inquiry/context';
import { ProductCard } from '../product-card';
import styles from './index.module.scss';

const PAGE_SIZE = 9;

const SORTS = [
  { id: 'relevance', label: 'Relevance' },
  { id: 'name', label: 'Name, A to Z' },
  { id: 'catNo', label: 'Catalog number' },
] as const;

type SortId = (typeof SORTS)[number]['id'];
type Filters = Record<FacetKey, string[]>;

const EMPTY_FILTERS: Filters = {
  organ: [],
  disease: [],
  format: [],
  species: [],
  availability: [],
};

function matchesQuery(product: Product, query: string) {
  if (!query) return true;
  const haystack = [
    product.name,
    product.catNo,
    product.organ,
    product.diagnosis,
    product.disease,
    product.format,
    product.summary,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

function matchesFilters(product: Product, filters: Filters, skip?: FacetKey) {
  return FACETS.every(({ key }) => {
    if (key === skip || filters[key].length === 0) return true;
    const value = product[key];
    return value !== undefined && filters[key].includes(value);
  });
}

// 导航下拉里的 Normal / Tumor & Disease 入口对应的 Tissue Status 预选项
const STATUS_PRESETS = {
  normal: ['Normal'],
  disease: ['Tumor', 'Non-Tumor Disease', 'Tumor-Adjacent'],
};

const TISSUE_CATEGORIES: (CategoryId | 'all')[] = ['all', 'tissue', 'tma'];

export function Catalog({
  initialCategory,
  initialStatus,
}: {
  initialCategory: CategoryId | 'all';
  initialStatus?: keyof typeof STATUS_PRESETS;
}) {
  const { count, openDrawer } = useInquiry();
  const [category, setCategory] = useState<CategoryId | 'all'>(initialCategory);
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<Filters>(() =>
    initialStatus
      ? { ...EMPTY_FILTERS, disease: STATUS_PRESETS[initialStatus] }
      : EMPTY_FILTERS,
  );
  const [organQuery, setOrganQuery] = useState('');
  const [collapsed, setCollapsed] = useState<FacetKey[]>([]);
  const [sort, setSort] = useState<SortId>('relevance');
  const [page, setPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  // 搜索词先筛一遍，品类标签和筛选项的数量都基于它计算
  const searched = useMemo(
    () => PRODUCTS.filter((product) => matchesQuery(product, query)),
    [query],
  );
  const inCategory = useMemo(
    () =>
      category === 'all'
        ? searched
        : searched.filter((product) => product.category === category),
    [searched, category],
  );
  const results = useMemo(() => {
    const list = inCategory.filter((product) =>
      matchesFilters(product, filters),
    );
    if (sort === 'name') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sort === 'catNo') {
      return [...list].sort((a, b) => a.catNo.localeCompare(b.catNo));
    }
    return list;
  }, [inCategory, filters, sort]);

  // 每组筛选项的数量：忽略本组已选项，其余条件照常生效
  const facets = useMemo(
    () =>
      FACETS.map(({ key, label }) => {
        const pool = inCategory.filter((product) =>
          matchesFilters(product, filters, key),
        );
        const counts = new Map<string, number>();
        const fixed =
          key === 'species' || key === 'availability'
            ? inCategory.some((product) => product[key] !== undefined)
            : TISSUE_CATEGORIES.includes(category);
        if (fixed) {
          for (const option of FIXED_OPTIONS[key]) counts.set(option, 0);
        }
        for (const product of inCategory) {
          const value = product[key];
          if (value !== undefined && !counts.has(value)) counts.set(value, 0);
        }
        for (const product of pool) {
          const value = product[key];
          if (value !== undefined) {
            counts.set(value, (counts.get(value) ?? 0) + 1);
          }
        }
        return {
          key,
          label,
          // 固定选项保持文档给定的顺序，其余按数量排序
          options: fixed
            ? [...counts.entries()]
            : [...counts.entries()].sort(
                (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]),
              ),
        };
      }).filter((facet) => facet.options.length > 0),
    [inCategory, filters, category],
  );

  const pageCount = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const visible = results.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const activeFilters = FACETS.flatMap(({ key }) =>
    filters[key].map((value) => ({ key, value })),
  );
  const firstShown = results.length === 0 ? 0 : (current - 1) * PAGE_SIZE + 1;
  const lastShown = (current - 1) * PAGE_SIZE + visible.length;

  const toggleFilter = (key: FacetKey, value: string) => {
    setFilters((state) => ({
      ...state,
      [key]: state[key].includes(value)
        ? state[key].filter((entry) => entry !== value)
        : [...state[key], value],
    }));
    setPage(1);
  };

  const changeCategory = (next: CategoryId | 'all') => {
    setCategory(next);
    setFilters(EMPTY_FILTERS);
    setPage(1);
  };

  const submitSearch = (event: FormEvent) => {
    event.preventDefault();
    setQuery(draft.trim());
    setPage(1);
    resultsRef.current?.scrollIntoView({ block: 'start' });
  };

  const clearAll = () => {
    setFilters(EMPTY_FILTERS);
    setQuery('');
    setDraft('');
    setPage(1);
  };

  const goToPage = (next: number) => {
    setPage(next);
    resultsRef.current?.scrollIntoView({ block: 'start' });
  };

  const tabs: { id: CategoryId | 'all'; label: string; count: number }[] = [
    { id: 'all', label: 'All Products', count: searched.length },
    ...CATEGORIES.map(({ id, label }) => ({
      id,
      label,
      count: searched.filter((product) => product.category === id).length,
    })),
  ];

  return (
    <div className={styles.page}>
      <section aria-labelledby="biobank-title" className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.breadcrumb}>
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Products &amp; Biobank</span>
          </p>
          <div className={styles.heroRow}>
            <h1 className={styles.heroTitle} id="biobank-title">
              Products &amp; Biobank
            </h1>
            <search>
              <form className={styles.search} onSubmit={submitSearch}>
                <Icon className={styles.searchIcon} name="search" size={24} />
                <input
                  aria-label="Search products"
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder="Search by product name, tissue, diagnosis, or catalog number"
                  type="search"
                  value={draft}
                />
                <button type="submit">Search</button>
              </form>
            </search>
          </div>
        </div>
      </section>

      <div className={styles.tabsBar} ref={resultsRef}>
        <div className={styles.tabsInner}>
          <div
            aria-label="Product categories"
            className={styles.tabs}
            role="tablist"
          >
            {tabs.map((tab) => (
              <button
                aria-selected={category === tab.id}
                className={`${styles.tab} ${category === tab.id ? styles.tabActive : ''}`}
                key={tab.id}
                onClick={() => changeCategory(tab.id)}
                role="tab"
                type="button"
              >
                {tab.label}
                <span className={styles.tabCount}>{tab.count}</span>
              </button>
            ))}
          </div>
          <button
            className={styles.inquiryButton}
            onClick={openDrawer}
            type="button"
          >
            <Icon name="list" size={18} />
            Inquiry List
            <span className={styles.inquiryCount}>{count}</span>
          </button>
        </div>
      </div>

      <div className={styles.main}>
        <div className={styles.mainInner}>
          <aside
            aria-label="Filters"
            className={`${styles.filters} ${filtersOpen ? styles.filtersOpen : ''}`}
          >
            <div className={styles.filtersHeader}>
              <h2>Filters</h2>
              <button
                disabled={activeFilters.length === 0 && !query}
                onClick={clearAll}
                type="button"
              >
                Clear all
              </button>
            </div>
            {facets.map((facet) => {
              const isCollapsed = collapsed.includes(facet.key);
              return (
                <fieldset className={styles.group} key={facet.key}>
                  <legend>
                    <button
                      aria-expanded={!isCollapsed}
                      onClick={() =>
                        setCollapsed((state) =>
                          isCollapsed
                            ? state.filter((key) => key !== facet.key)
                            : [...state, facet.key],
                        )
                      }
                      type="button"
                    >
                      {facet.label}
                      <Icon
                        className={isCollapsed ? '' : styles.chevronUp}
                        name="chevronDown"
                        size={18}
                      />
                    </button>
                  </legend>
                  {!isCollapsed && facet.key === 'organ' && (
                    <input
                      aria-label="Search tissue or organ"
                      className={styles.groupSearch}
                      onChange={(event) => setOrganQuery(event.target.value)}
                      placeholder="Search tissue or organ"
                      type="search"
                      value={organQuery}
                    />
                  )}
                  {!isCollapsed && (
                    <ul
                      className={
                        facet.key === 'organ' ? styles.groupScroll : undefined
                      }
                    >
                      {(facet.key === 'organ'
                        ? facet.options
                            .filter(([value]) =>
                              value
                                .toLowerCase()
                                .includes(organQuery.trim().toLowerCase()),
                            )
                            // 有货的组织排在前面，暂无产品的排到后面
                            .sort(
                              ([, a], [, b]) => Number(b > 0) - Number(a > 0),
                            )
                        : facet.options
                      ).map(([value, total]) => {
                        const checked = filters[facet.key].includes(value);
                        return (
                          <li key={value}>
                            <label
                              className={`${styles.check} ${total === 0 && !checked ? styles.checkEmpty : ''}`}
                            >
                              <input
                                checked={checked}
                                disabled={total === 0 && !checked}
                                onChange={() => toggleFilter(facet.key, value)}
                                type="checkbox"
                              />
                              <span aria-hidden="true" className={styles.box}>
                                <Icon
                                  name="check"
                                  size={14}
                                  strokeWidth={2.5}
                                />
                              </span>
                              <span className={styles.checkLabel}>{value}</span>
                              <span className={styles.checkCount}>{total}</span>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </fieldset>
              );
            })}
          </aside>

          <section aria-label="Products" className={styles.results}>
            <div className={styles.toolbar}>
              <div className={styles.toolbarLeft}>
                <button
                  aria-expanded={filtersOpen}
                  className={styles.filterToggle}
                  onClick={() => setFiltersOpen(!filtersOpen)}
                  type="button"
                >
                  Filters
                  {activeFilters.length > 0 && ` (${activeFilters.length})`}
                  <Icon
                    className={filtersOpen ? styles.chevronUp : ''}
                    name="chevronDown"
                    size={16}
                  />
                </button>
                <p aria-live="polite" className={styles.count}>
                  {results.length === 0
                    ? 'No products match'
                    : `Showing ${firstShown}–${lastShown} of ${results.length} products`}
                </p>
                {query && (
                  <button
                    aria-label={`Remove search “${query}”`}
                    className={styles.chip}
                    onClick={() => {
                      setQuery('');
                      setDraft('');
                      setPage(1);
                    }}
                    type="button"
                  >
                    “{query}”
                    <Icon name="close" size={14} />
                  </button>
                )}
                {activeFilters.map(({ key, value }) => (
                  <button
                    aria-label={`Remove filter ${value}`}
                    className={styles.chip}
                    key={`${key}-${value}`}
                    onClick={() => toggleFilter(key, value)}
                    type="button"
                  >
                    {value}
                    <Icon name="close" size={14} />
                  </button>
                ))}
              </div>
              <label className={styles.sort}>
                <span>Sort by:</span>
                <select
                  onChange={(event) => {
                    setSort(event.target.value as SortId);
                    setPage(1);
                  }}
                  value={sort}
                >
                  {SORTS.map(({ id, label }) => (
                    <option key={id} value={id}>
                      {label}
                    </option>
                  ))}
                </select>
                <Icon name="chevronDown" size={16} />
              </label>
            </div>

            {visible.length > 0 ? (
              <div className={styles.grid}>
                {visible.map((product) => (
                  <ProductCard key={product.slug} product={product} />
                ))}
              </div>
            ) : (
              <div className={styles.empty}>
                <h3>Nothing matches these filters yet.</h3>
                <p>
                  Clear a filter to widen the search, or tell us what you need
                  and we will source it.
                </p>
                <button onClick={clearAll} type="button">
                  Clear search and filters
                </button>
              </div>
            )}

            {pageCount > 1 && (
              <nav aria-label="Pagination" className={styles.pagination}>
                <button
                  aria-label="Previous page"
                  disabled={current === 1}
                  onClick={() => goToPage(current - 1)}
                  type="button"
                >
                  <Icon name="chevronLeft" size={18} />
                </button>
                {Array.from({ length: pageCount }, (_, index) => index + 1).map(
                  (number) => (
                    <button
                      aria-current={number === current ? 'page' : undefined}
                      aria-label={`Page ${number}`}
                      className={number === current ? styles.pageActive : ''}
                      key={number}
                      onClick={() => goToPage(number)}
                      type="button"
                    >
                      {number}
                    </button>
                  ),
                )}
                <button
                  aria-label="Next page"
                  disabled={current === pageCount}
                  onClick={() => goToPage(current + 1)}
                  type="button"
                >
                  <Icon name="chevronRight" size={18} />
                </button>
              </nav>
            )}
          </section>
        </div>
      </div>

      <section aria-labelledby="biobank-custom-title" className={styles.cta}>
        <div className={styles.ctaInner}>
          <h2 id="biobank-custom-title">Can’t find what you need?</h2>
          <p>
            Tell us the tissue type, diagnosis, format, and quantity. Our team
            prepares custom specimens and models on request.
          </p>
          <div className={styles.ctaActions}>
            <ArrowButton className={styles.ctaAction} href="/request-quote">
              Request Custom Sourcing
            </ArrowButton>
            <ArrowButton className={styles.ctaAction} href="/contact">
              Contact Us
            </ArrowButton>
          </div>
        </div>
      </section>
    </div>
  );
}
