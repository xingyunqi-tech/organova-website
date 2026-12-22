import styles from './index.module.scss';

export interface NewsCardProps {
  category: string;
  date: string;
  title: string;
  summary: string;
  image: string;
  className?: string;
}

export function NewsCard({
  category,
  date,
  title,
  summary,
  image,
  className,
}: NewsCardProps) {
  return (
    <article className={`${styles.card} ${className ?? ''}`}>
      <div className={styles.media}>
        <img alt="" loading="lazy" src={image} />
      </div>
      <div className={styles.body}>
        <p className={styles.meta}>
          <span className={styles.tag}>{category}</span>
          <time>{date}</time>
        </p>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.summary}>{summary}</p>
      </div>
    </article>
  );
}
