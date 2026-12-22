'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import styles from './index.module.scss';

type SubLink = { label: string; href: string };
type NavLink = {
  label: string;
  href: string;
  groups?: { title: string; links: SubLink[] }[];
};

// 1218 调整：顶部固定导航只保留四个一级栏目
const MAIN_LINKS: NavLink[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Products & Biobank',
    href: '/biobank',
    groups: [
      {
        title: 'Tissue Specimens',
        links: [
          {
            label: 'Normal Human Tissue',
            href: '/biobank?category=tissue&status=normal',
          },
          {
            label: 'Tumor & Disease Tissue',
            href: '/biobank?category=tissue&status=disease',
          },
        ],
      },
      {
        title: 'Tissue Microarrays',
        links: [
          {
            label: 'Normal Human Tissue TMA',
            href: '/biobank?category=tma&status=normal',
          },
          {
            label: 'Tumor & Disease Tissue TMA',
            href: '/biobank?category=tma&status=disease',
          },
          {
            label: 'TMA Equipment & Consumables',
            href: '/biobank?category=tmaEquipment',
          },
        ],
      },
      {
        title: 'Organoids',
        links: [
          { label: 'Organoid Models', href: '/biobank?category=organoid' },
          {
            label: 'Organoid Reagents & Consumables',
            href: '/biobank?category=reagents',
          },
        ],
      },
    ],
  },
  { label: 'Services & Custom', href: '/services' },
  { label: 'About Us', href: '/about' },
];

export function HomeNavigation({ position }: { position: 'top' | 'footer' }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const isTop = position === 'top';
  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);
  const menuId = `home-${position}-navigation`;

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  // 顶部导航在首屏透明，滚动后加深色底
  useEffect(() => {
    if (!isTop) return;
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isTop]);

  return (
    <div
      className={`${styles.wrapper} ${isTop ? styles.top : styles.bottom} ${
        isTop && (scrolled || menuOpen) ? styles.solid : ''
      }`}
    >
      {isTop && (
        <a className={styles.skipLink} href="#main-content">
          Skip to content
        </a>
      )}
      <nav
        aria-label={isTop ? 'Main navigation' : 'Footer navigation'}
        className={styles.nav}
      >
        <Link
          aria-label="OrgaNova Bio home"
          className={styles.logo}
          href="/"
          onClick={() => setMenuOpen(false)}
        >
          <img
            alt=""
            className={styles.logoMark}
            src="/assets/images/home-v2/logo-1218-mark.png"
          />
          <img
            alt="OrgaNova Bio"
            className={styles.logoWord}
            src="/assets/images/home-v2/logo-1218-word-light.svg"
          />
        </Link>
        {isTop && (
          <button
            aria-controls={menuId}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            className={styles.menuToggle}
            onClick={() => setMenuOpen(!menuOpen)}
            ref={menuButton}
            type="button"
          >
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
            <span
              aria-hidden="true"
              className={`${styles.menuIcon} ${menuOpen ? styles.menuIconOpen : ''}`}
            />
          </button>
        )}
        <ul
          className={`${styles.links} ${menuOpen ? styles.open : ''}`}
          id={menuId}
        >
          {MAIN_LINKS.map(({ label, href, groups }) => (
            <li
              className={groups && isTop ? styles.hasMenu : undefined}
              key={label}
            >
              <Link
                aria-current={isActive(href) ? 'page' : undefined}
                className={isActive(href) ? styles.active : undefined}
                href={href}
                onClick={() => setMenuOpen(false)}
                prefetch={false}
              >
                {label}
                {groups && isTop && (
                  <svg
                    aria-hidden="true"
                    className={styles.chevron}
                    fill="none"
                    height="10"
                    viewBox="0 0 10 10"
                    width="10"
                  >
                    <path
                      d="M1.5 3.5 5 7l3.5-3.5"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    />
                  </svg>
                )}
              </Link>
              {groups && isTop && (
                <div className={styles.dropdown}>
                  {groups.map((group) => (
                    <div className={styles.dropdownGroup} key={group.title}>
                      <p>{group.title}</p>
                      <ul>
                        {group.links.map((link) => (
                          <li key={link.label}>
                            <Link
                              href={link.href}
                              onClick={() => setMenuOpen(false)}
                              prefetch={false}
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
