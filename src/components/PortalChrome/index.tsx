'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { HomeNavigation } from '@/components/HomeNavigation';
import { PortalHeader } from '@/components/PortalHeader';
import { PortalStickyNav } from '@/components/PortalStickyNav';
import styles from './index.module.scss';

export function PortalChrome({
  children,
  defaultFooter,
  homeFooter,
}: {
  children: ReactNode;
  defaultFooter: ReactNode;
  homeFooter: ReactNode;
}) {
  const pathname = usePathname();
  // 1218 新版页面统一使用 v2 的导航与页脚
  const isHome =
    pathname === '/' ||
    pathname.startsWith('/biobank') ||
    ['/about', '/services', '/news', '/contact', '/request-quote'].includes(
      pathname,
    );

  return (
    <div className={isHome ? styles.home : undefined}>
      {isHome ? <HomeNavigation position="top" /> : <PortalHeader />}
      <main id="main-content">{children}</main>
      {isHome ? <HomeNavigation position="footer" /> : <PortalStickyNav />}
      {isHome ? homeFooter : defaultFooter}
    </div>
  );
}
