import type { ReactNode } from 'react';
import { InquiryProvider } from './_components/inquiry/context';
import { InquiryDrawer } from './_components/inquiry/drawer';
import styles from './layout.module.scss';

export default function BiobankLayout({ children }: { children: ReactNode }) {
  return (
    <InquiryProvider>
      <div className={styles.scope}>
        {children}
        <InquiryDrawer />
      </div>
    </InquiryProvider>
  );
}
