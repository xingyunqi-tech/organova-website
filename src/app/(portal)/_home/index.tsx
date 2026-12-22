import localFont from 'next/font/local';
import Capabilities from './capabilities';
import HeroBanner from './hero-banner';
import styles from './index.module.scss';
import NewsInsights from './news-insights';
import WhatWeDo from './what-we-do';

const homeSerif = localFont({
  src: [
    {
      path: './fonts/roboto-serif-normal.woff2',
      style: 'normal',
      weight: '100 900',
    },
    {
      path: './fonts/roboto-serif-italic.woff2',
      style: 'italic',
      weight: '100 900',
    },
  ],
  variable: '--font-home-serif',
  display: 'swap',
});

export default function HomeView() {
  return (
    <div className={`${homeSerif.variable} ${styles.home}`}>
      <HeroBanner />
      <WhatWeDo />
      <Capabilities />
      <NewsInsights />
    </div>
  );
}
