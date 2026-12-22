'use client';

import { useState } from 'react';
import { ProductImage } from '../_components/product-card';
import type { Product } from '../_lib/products';
import styles from './index.module.scss';

export function Gallery({ product }: { product: Product }) {
  const images = product.gallery ?? (product.image ? [product.image] : []);
  const [active, setActive] = useState(0);

  return (
    <div className={styles.gallery}>
      <div className={styles.mainImage}>
        {images.length > 0 ? (
          <img
            alt={product.imageAlt ?? ''}
            decoding="async"
            src={images[active] ?? images[0]}
          />
        ) : (
          <ProductImage product={product} />
        )}
      </div>
      {images.length > 1 && (
        <ul aria-label="Product images" className={styles.thumbs}>
          {images.map((src, index) => (
            <li key={src}>
              <button
                aria-label={`Show image ${index + 1} of ${images.length}`}
                aria-pressed={index === active}
                className={index === active ? styles.thumbActive : undefined}
                onClick={() => setActive(index)}
                type="button"
              >
                <img alt="" decoding="async" loading="lazy" src={src} />
              </button>
            </li>
          ))}
        </ul>
      )}
      {images.length > 0 && (
        <p className={styles.galleryNote}>
          Images are representative. Lot-specific images ship with each order.
        </p>
      )}
    </div>
  );
}
