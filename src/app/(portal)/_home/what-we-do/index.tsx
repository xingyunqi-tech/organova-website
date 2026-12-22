'use client';

import { useState } from 'react';
import styles from './index.module.scss';

// 1218 文档提供的 Learn More 展开文案
const DETAILS = [
  'OrgaNova begins with human tissue as a source of biological context. We develop research-ready tissue products and analytical workflows—including histology, tissue microarrays, and biomarker analysis—to support the characterization of tissue structure and disease-relevant features.',
  'We are expanding this platform through spatial biology and tissue-derived organoid models. Together, these capabilities are intended to connect tissue architecture, molecular context, and functional response across preclinical research.',
];

export default function WhatWeDo() {
  const [expanded, setExpanded] = useState(false);
  return (
    <section aria-labelledby="what-we-do-title" className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.label} id="what-we-do-title">
          WHAT WE DO
        </h2>
        <div className={styles.content}>
          <p className={styles.summary}>
            OrgaNova develops human tissue–based products and research platforms
            that connect tissue resources with structural, spatial, and
            functional insight.
          </p>
          <div
            className={styles.detail}
            hidden={!expanded}
            id="what-we-do-details"
          >
            {DETAILS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <button
            aria-controls="what-we-do-details"
            aria-expanded={expanded}
            className={styles.toggle}
            onClick={() => setExpanded(!expanded)}
            type="button"
          >
            {expanded ? 'Show Less' : 'Learn More'}
          </button>
        </div>
      </div>
    </section>
  );
}
