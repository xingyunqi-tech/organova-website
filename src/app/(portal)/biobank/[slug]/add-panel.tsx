'use client';

import { useEffect, useState } from 'react';
import { Icon } from '../_components/icons';
import { useInquiry } from '../_components/inquiry/context';
import { Stepper } from '../_components/stepper';
import type { Product } from '../_lib/products';
import styles from './index.module.scss';

export function AddPanel({ product }: { product: Product }) {
  const { items, add, openDrawer } = useInquiry();
  const existing = items.find((item) => item.slug === product.slug);
  // 每个产品至少有一种规格
  const [format, setFormat] = useState(product.formats[0] as string);
  const [qty, setQty] = useState(1);

  // 清单里已有该产品时，回填之前选的规格和数量
  useEffect(() => {
    if (!existing) return;
    setFormat(existing.format);
    setQty(existing.qty);
  }, [existing]);

  const changed =
    existing && (existing.format !== format || existing.qty !== qty);

  return (
    <div className={styles.addPanel}>
      <fieldset className={styles.formats}>
        <legend>Format</legend>
        <div>
          {product.formats.map((option) => (
            <label key={option}>
              <input
                checked={format === option}
                name="format"
                onChange={() => setFormat(option)}
                type="radio"
                value={option}
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className={styles.actions}>
        <Stepper label="Quantity" onChange={setQty} size="lg" value={qty} />
        <button
          className={styles.primary}
          onClick={() => {
            if (!existing || changed) {
              add({ slug: product.slug, format, qty });
            }
            openDrawer();
          }}
          type="button"
        >
          <Icon name={existing && !changed ? 'list' : 'plus'} size={20} />
          {!existing && 'Add to Inquiry List'}
          {existing && changed && 'Update Inquiry List'}
          {existing && !changed && 'View Inquiry List'}
        </button>
      </div>
      {existing && !changed && (
        <p aria-live="polite" className={styles.addedNote}>
          <Icon name="check" size={16} strokeWidth={2.2} />
          In your inquiry list
        </p>
      )}
    </div>
  );
}
