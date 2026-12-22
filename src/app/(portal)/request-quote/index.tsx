'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { api } from '@/lib/trpc/react';
import {
  INQUIRY_STORAGE_KEY,
  type InquiryItem,
} from '../biobank/_components/inquiry/context';
import { getProduct } from '../biobank/_lib/products';
import styles from './index.module.scss';
import QuoteFormStep1, { type Step1Data } from './quote-form-step1';
import QuoteFormStep2, { type Step2Data } from './quote-form-step2';
import StepIndicator from './step-indicator';
import ThankYou from './thank-you';

const INITIAL_S1: Step1Data = {
  cancerType: '',
  drugModality: '',
  studyType: '',
  numCompounds: '',
  turnaround: '',
};

const INITIAL_S2: Step2Data = {
  firstName: '',
  lastName: '',
  email: '',
  company: '',
  jobTitle: '',
  phone: '',
};

export default function RequestQuoteView() {
  const [step, setStep] = useState<1 | 2>(1);
  const [s1, setS1] = useState<Step1Data>(INITIAL_S1);
  const [s2, setS2] = useState<Step2Data>(INITIAL_S2);
  const [submitted, setSubmitted] = useState(false);
  const router = useRouter();

  // 从产品目录带过来的询价清单（保存在浏览器本地）
  const [inquiryItems, setInquiryItems] = useState<InquiryItem[]>([]);
  const [inquiryNote, setInquiryNote] = useState('');
  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(INQUIRY_STORAGE_KEY) ?? 'null',
      );
      if (Array.isArray(saved?.items)) setInquiryItems(saved.items);
      if (typeof saved?.note === 'string') setInquiryNote(saved.note);
    } catch {
      // 本地数据损坏时按没有清单处理
    }
  }, []);

  const inquiryRows = useMemo(
    () =>
      inquiryItems.flatMap((item) => {
        const product = getProduct(item.slug);
        return product ? [{ item, product }] : [];
      }),
    [inquiryItems],
  );
  const hasInquiry = inquiryRows.length > 0;

  const submit = api.leads.submitRfq.useMutation({
    onSuccess: () => {
      if (hasInquiry) localStorage.removeItem(INQUIRY_STORAGE_KEY);
      setSubmitted(true);
    },
  });

  /* Step 1 下拉框 onChange 工厂函数（PortalSelect 回传字符串值） */
  const handleS1Change = (k: keyof Step1Data) => (value: string) =>
    setS1((p) => ({ ...p, [k]: value }));

  /* Step 2 输入框 onChange 工厂函数（FloatingField 回传字符串值） */
  const handleS2Change = (k: keyof Step2Data) => (value: string) =>
    setS2((p) => ({ ...p, [k]: value }));

  /* Step 1 提交 → 前往 Step 2 */
  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  /* Step 2 提交 → 发送请求 */
  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (hasInquiry) {
      const lines = inquiryRows.map(
        ({ item, product }, index) =>
          `${index + 1}. ${product.name} — ${product.catNo} — ${item.format} × ${item.qty}`,
      );
      const note = inquiryNote.trim();
      const message = [
        `Product inquiry (${lines.length} ${lines.length === 1 ? 'item' : 'items'})`,
        ...lines,
        ...(note ? ['', `Notes: ${note}`] : []),
      ]
        .join('\n')
        .slice(0, 5000);
      submit.mutate({ message, ...s2 });
      return;
    }
    submit.mutate({ ...s1, ...s2 });
  };

  /* 提交成功后显示 Thank You 页面 */
  if (submitted) {
    return <ThankYou inquiry={hasInquiry} />;
  }

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        {/* 标题区 — Figma: 标题 y:402, 副标题 y:566 */}
        <header className={styles.header}>
          <h1 className={styles.title}>
            {hasInquiry ? 'Request a Quote.' : 'Tell Us About Your Program.'}
          </h1>
          <p className={styles.subtitle}>
            {hasInquiry
              ? 'Review your inquiry list, then tell us where to send the quote.'
              : 'The more detail you provide, the faster we can design a study that fits your needs.'}
          </p>
        </header>

        {hasInquiry ? (
          <>
            {/* 询价清单摘要：让访客确认提交的内容 */}
            <section
              aria-labelledby="inquiry-summary"
              className={styles.summary}
            >
              <div className={styles.summaryHead}>
                <h2 id="inquiry-summary">
                  Your inquiry list
                  <span>
                    {inquiryRows.length}{' '}
                    {inquiryRows.length === 1 ? 'item' : 'items'}
                  </span>
                </h2>
                <a href="/biobank">Edit list</a>
              </div>
              <ul>
                {inquiryRows.map(({ item, product }) => (
                  <li key={item.slug}>
                    <div>
                      <strong>{product.name}</strong>
                      <span>
                        {product.catNo} · {item.format}
                      </span>
                    </div>
                    <span className={styles.summaryQty}>Qty {item.qty}</span>
                  </li>
                ))}
              </ul>
              {inquiryNote.trim() && (
                <p className={styles.summaryNote}>
                  <span>Notes</span>
                  {inquiryNote.trim()}
                </p>
              )}
              <p className={styles.summaryHint}>
                Pricing and availability are confirmed by quote. No payment is
                taken online. Human-derived materials require a signed material
                transfer agreement.
              </p>
            </section>

            <div className={styles.formArea}>
              <QuoteFormStep2
                backLabel="Back to Catalog"
                data={s2}
                errorMessage={submit.error?.message}
                isError={submit.isError}
                isPending={submit.isPending}
                onBack={() => router.push('/biobank')}
                onChange={handleS2Change}
                onSubmit={handleStep2Submit}
                submitLabel="Submit Quote Request"
              />
            </div>
          </>
        ) : (
          <>
            {/* 步骤指示器 — Figma: x:651, y:683, width:618 */}
            <div className={styles.stepperWrapper}>
              <StepIndicator currentStep={step} />
            </div>

            {/* 表单区 — Figma: x:240, y:765 起 */}
            <div className={styles.formArea}>
              {step === 1 && (
                <QuoteFormStep1
                  data={s1}
                  onChange={handleS1Change}
                  onSubmit={handleStep1Submit}
                />
              )}
              {step === 2 && (
                <QuoteFormStep2
                  data={s2}
                  errorMessage={submit.error?.message}
                  isError={submit.isError}
                  isPending={submit.isPending}
                  onBack={() => setStep(1)}
                  onChange={handleS2Change}
                  onSubmit={handleStep2Submit}
                />
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
