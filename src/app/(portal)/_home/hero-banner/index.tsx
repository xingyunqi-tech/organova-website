import { ArrowButton } from '@/components/ArrowButton';
import styles from './index.module.scss';

export default function HeroBanner() {
  return (
    <section aria-labelledby="home-title" className={styles.hero}>
      <div aria-hidden="true" className={styles.art}>
        <video
          autoPlay
          className={styles.background}
          loop
          muted
          playsInline
          poster="/assets/video/banner-seamless-4k-poster.webp"
          preload="auto"
          src="/assets/video/banner-seamless-4k.mp4"
        />
        <div className={styles.shade} />
      </div>
      <img
        alt=""
        aria-hidden="true"
        className={styles.fade}
        src="/assets/images/home-v2/b1861.png"
      />
      <div className={styles.content}>
        <div className={styles.headingGroup}>
          <p className={styles.eyebrow}>
            From Human Tissue to Translational Insight
          </p>
          <h1 className={styles.title} id="home-title">
            <span className={styles.titleItalic}>
              Advancing Preclinical Research
            </span>
            <span className={styles.titleBold}>Through Human Tissue</span>
          </h1>
        </div>
        <div className={styles.intro}>
          <p>
            From human biospecimens to tissue products, advanced analysis,
            spatial biology, and functional organoid models.
          </p>
        </div>
        <div className={styles.philosophy}>
          <h2>Human Tissue at the Center of Translational Research</h2>
          <p>
            Human tissues provide a direct window into human biology and
            disease. By retaining native tissue architecture, cellular
            diversity, and biological context, they can support more relevant
            research—from tissue characterization and biomarker analysis to the
            development of functional human models.
          </p>
          <div className={styles.actions}>
            <ArrowButton
              className={styles.action}
              href="/biobank"
              variant="dark"
            >
              Explore Our Products
            </ArrowButton>
            <ArrowButton
              className={styles.action}
              href="/services"
              variant="dark"
            >
              View Our Services
            </ArrowButton>
          </div>
        </div>
      </div>
    </section>
  );
}
