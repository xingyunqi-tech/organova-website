'use client';

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

export interface InquiryItem {
  slug: string;
  format: string;
  qty: number;
}

interface InquiryContextValue {
  items: InquiryItem[];
  count: number;
  open: boolean;
  note: string;
  has: (slug: string) => boolean;
  add: (item: InquiryItem) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  setNote: (note: string) => void;
  openDrawer: () => void;
  closeDrawer: () => void;
}

export const INQUIRY_STORAGE_KEY = 'organova-inquiry-list';

const InquiryContext = createContext<InquiryContextValue | null>(null);

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<InquiryItem[]>([]);
  const [note, setNote] = useState('');
  const [open, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // 清单保存在浏览器本地，刷新或换页后仍在
  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(INQUIRY_STORAGE_KEY) ?? 'null',
      );
      if (Array.isArray(saved?.items)) setItems(saved.items);
      if (typeof saved?.note === 'string') setNote(saved.note);
    } catch {
      // 本地数据损坏时按空清单处理
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(INQUIRY_STORAGE_KEY, JSON.stringify({ items, note }));
  }, [hydrated, items, note]);

  const add = useCallback((item: InquiryItem) => {
    setItems((current) =>
      current.some((entry) => entry.slug === item.slug)
        ? current.map((entry) => (entry.slug === item.slug ? item : entry))
        : [...current, item],
    );
  }, []);

  const remove = useCallback((slug: string) => {
    setItems((current) => current.filter((entry) => entry.slug !== slug));
  }, []);

  const setQty = useCallback((slug: string, qty: number) => {
    setItems((current) =>
      current.map((entry) =>
        entry.slug === slug
          ? { ...entry, qty: Math.min(99, Math.max(1, qty)) }
          : entry,
      ),
    );
  }, []);

  const value = useMemo<InquiryContextValue>(
    () => ({
      items,
      count: items.length,
      open,
      note,
      has: (slug) => items.some((entry) => entry.slug === slug),
      add,
      remove,
      setQty,
      setNote,
      openDrawer: () => setOpen(true),
      closeDrawer: () => setOpen(false),
    }),
    [items, open, note, add, remove, setQty],
  );

  return (
    <InquiryContext.Provider value={value}>{children}</InquiryContext.Provider>
  );
}

export function useInquiry() {
  const context = useContext(InquiryContext);
  if (!context) {
    throw new Error('useInquiry must be used inside <InquiryProvider>');
  }
  return context;
}
