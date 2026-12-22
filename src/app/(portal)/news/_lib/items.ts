/**
 * News & Insights 的占位数据。
 * 分类、标题、摘要、配图均为版式验证用，上线前替换为客户提供的内容（或接后台）。
 */

const IMG = '/assets/images/home-v2';

export const NEWS_CATEGORIES = [
  'Company News',
  'Research Insight',
  'Event',
] as const;

export type NewsCategory = (typeof NEWS_CATEGORIES)[number];

export interface NewsItem {
  id: string;
  category: NewsCategory;
  date: string;
  title: string;
  summary: string;
  image: string;
}

const SAMPLES: [NewsCategory, string, string][] = [
  ['Company News', 'Dec 18, 2026', '93466.png'],
  ['Research Insight', 'Dec 02, 2026', '18d8f.png'],
  ['Event', 'Nov 20, 2026', 'd7dde.png'],
  ['Research Insight', 'Nov 05, 2026', '8ec2f.png'],
  ['Company News', 'Oct 22, 2026', 'd7dde.png'],
  ['Event', 'Oct 08, 2026', '93466.png'],
];

export const NEWS_ITEMS: NewsItem[] = SAMPLES.map(
  ([category, date, image], index) => ({
    id: `sample-${index + 1}`,
    category,
    date,
    title: 'Sample headline — article title to be supplied',
    summary: 'Sample summary line, supplied with the article.',
    image: `${IMG}/${image}`,
  }),
);
