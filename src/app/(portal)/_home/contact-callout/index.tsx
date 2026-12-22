import { ArrowButton } from '@/components/ArrowButton';
import styles from './index.module.scss';

export default function ContactCallout() {
  return (
    <section aria-labelledby="home-contact-title" className={styles.section}>
      <div className={styles.inner}>
        <h2 id="home-contact-title">Human Biology, Before the Clinic.</h2>
        <p>
          Partner with OrgaNova to connect human tissue, advanced analysis, and
          functional models in a research program designed around your
          scientific objectives.
        </p>
        <div className={styles.actions}>
          <ArrowButton className={styles.action} href="/request-quote">
            Discuss Your Project
          </ArrowButton>
          <ArrowButton className={styles.action} href="/contact">
            Contact Us
          </ArrowButton>
        </div>
      </div>
    </section>
  );
}
