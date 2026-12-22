'use client';

import Link from 'next/link';
import { getCategory, type Product } from '../../_lib/products';
import { Icon } from '../icons';
import { useInquiry } from '../inquiry/context';
import styles from './index.module.scss';

export function ProductTags({ product }: { product: Product }) {
  const category = getCategory(product.category);
  return (
    <ul aria-label="Product type" className={styles.tags}>
      <li className={`${styles.tag} ${styles[category.tone]}`}>
        {category.label}
      </li>
      {product.extraTag && (
        <li className={`${styles.tag} ${styles[product.extraTag.tone]}`}>
          {product.extraTag.label}
        </li>
      )}
    </ul>
  );
}

export function ProductImage({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  if (product.image) {
    return (
      <img
        alt={product.imageAlt ?? ''}
        className={className}
        decoding="async"
        loading="lazy"
        src={product.image}
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className={`${styles.placeholder} ${styles[`ph-${product.category}`] ?? ''} ${className ?? ''}`}
    >
      <Icon name={product.placeholder ?? 'flask'} size={56} strokeWidth={1.2} />
    </span>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { has, add, remove } = useInquiry();
  const added = has(product.slug);
  const href = `/biobank/${product.slug}`;

  return (
    <article className={styles.card}>
      <Link
        aria-hidden="true"
        className={styles.imageWrap}
        href={href}
        tabIndex={-1}
      >
        <ProductImage className={styles.image} product={product} />
      </Link>
      <div className={styles.body}>
        <ProductTags product={product} />
        <h3 className={styles.title}>
          <Link href={href}>{product.name}</Link>
        </h3>
        <p className={styles.catNo}>
          {product.catNo}
          <span className={styles.stock}>
            <span
              aria-hidden="true"
              className={
                product.availability === 'In Stock'
                  ? styles.dotStock
                  : styles.dotOrder
              }
            />
            {product.availability}
          </span>
        </p>
        <p className={styles.summary}>{product.summary}</p>
        <div className={styles.footer}>
          <Link
            aria-label={`View details for ${product.name}`}
            className={styles.link}
            href={href}
          >
            View details
            <Icon name="arrow" size={18} />
          </Link>
          <button
            aria-label={
              added
                ? `Remove ${product.name} from inquiry list`
                : `Add ${product.name} to inquiry list`
            }
            aria-pressed={added}
            className={`${styles.add} ${added ? styles.added : ''}`}
            onClick={() =>
              added
                ? remove(product.slug)
                : add({
                    slug: product.slug,
                    // 每个产品至少有一种规格
                    format: product.formats[0] as string,
                    qty: 1,
                  })
            }
            type="button"
          >
            <Icon name={added ? 'check' : 'plus'} size={16} />
            {added ? 'Added' : 'Add to inquiry'}
          </button>
        </div>
      </div>
    </article>
  );
}
