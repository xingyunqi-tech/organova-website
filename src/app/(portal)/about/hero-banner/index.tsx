import styles from './index.module.scss';

export default function HeroBanner() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <h1 className={styles.title}>Human Biology, Carried Forward</h1>
        <p className={styles.subtitle}>
          Human tissue carries the cellular relationships, tissue architecture,
          molecular signals, and disease context that define human biology. It
          provides a biologically grounded foundation for preclinical and
          translational research.
        </p>
      </div>
    </section>
  );
}
