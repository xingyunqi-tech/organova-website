'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { getProduct } from '../../_lib/products';
import { Icon } from '../icons';
import { ProductImage } from '../product-card';
import { Stepper } from '../stepper';
import { useInquiry } from './context';
import styles from './drawer.module.scss';

export function InquiryDrawer() {
  const { items, open, note, closeDrawer, remove, setQty, setNote } =
    useInquiry();
  const closeButton = useRef<HTMLButtonElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    lastFocused.current = document.activeElement as HTMLElement | null;
    closeButton.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeDrawer();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      lastFocused.current?.focus();
    };
  }, [open, closeDrawer]);

  const rows = items.flatMap((item) => {
    const product = getProduct(item.slug);
    return product ? [{ item, product }] : [];
  });

  return (
    <div
      aria-hidden={!open}
      className={`${styles.root} ${open ? styles.open : ''}`}
      inert={!open}
    >
      {/* biome-ignore lint/a11y/noStaticElementInteractions: 遮罩仅作为鼠标点击关闭的补充，键盘用户用 Esc 或关闭按钮 */}
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: 同上 */}
      <div className={styles.overlay} onClick={closeDrawer} />
      <aside
        aria-labelledby="inquiry-drawer-title"
        aria-modal="true"
        className={styles.panel}
        role="dialog"
      >
        <header className={styles.header}>
          <div>
            <h2 id="inquiry-drawer-title">Inquiry List</h2>
            <span>
              {rows.length} {rows.length === 1 ? 'item' : 'items'}
            </span>
          </div>
          <button
            aria-label="Close inquiry list"
            onClick={closeDrawer}
            ref={closeButton}
            type="button"
          >
            <Icon name="close" size={24} />
          </button>
        </header>

        <div className={styles.scroll}>
          {rows.length === 0 ? (
            <div className={styles.empty}>
              <h3>Your inquiry list is empty.</h3>
              <p>
                Add products from the catalog, then send the list to our team
                for pricing and availability.
              </p>
            </div>
          ) : (
            <>
              <ul className={styles.items}>
                {rows.map(({ item, product }) => (
                  <li key={item.slug}>
                    <Link
                      aria-hidden="true"
                      className={styles.thumb}
                      href={`/biobank/${product.slug}`}
                      onClick={closeDrawer}
                      tabIndex={-1}
                    >
                      <ProductImage product={product} />
                    </Link>
                    <div className={styles.itemBody}>
                      <Link
                        className={styles.itemName}
                        href={`/biobank/${product.slug}`}
                        onClick={closeDrawer}
                      >
                        {product.name}
                      </Link>
                      <p className={styles.itemCat}>{product.catNo}</p>
                      <p className={styles.itemFormat}>{item.format}</p>
                      <div className={styles.itemActions}>
                        <Stepper
                          label={`Quantity of ${product.name}`}
                          onChange={(qty) => setQty(item.slug, qty)}
                          value={item.qty}
                        />
                        <button
                          aria-label={`Remove ${product.name}`}
                          className={styles.remove}
                          onClick={() => remove(item.slug)}
                          type="button"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <label className={styles.note}>
                <span>Notes for our team (optional)</span>
                <textarea
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="Study goals, required quantity per lot, matched samples, timeline…"
                  rows={4}
                  value={note}
                />
              </label>
            </>
          )}
        </div>

        <footer className={styles.footer}>
          <p>
            Pricing and availability are confirmed by quote. No payment is taken
            online.
          </p>
          {rows.length > 0 ? (
            <Link
              className={styles.primary}
              href="/request-quote"
              onClick={closeDrawer}
            >
              Request a Quote
              <Icon name="arrow" size={20} />
            </Link>
          ) : (
            <span aria-disabled="true" className={styles.primary}>
              Request a Quote
              <Icon name="arrow" size={20} />
            </span>
          )}
          <button
            className={styles.continue}
            onClick={closeDrawer}
            type="button"
          >
            Continue browsing
          </button>
        </footer>
      </aside>
    </div>
  );
}
