import type { Metadata } from 'next';
import { ArrowButton } from '@/components/ArrowButton';
import { SERVICES } from '../_home/capabilities';
import styles from './index.module.scss';

export const metadata: Metadata = {
  title: 'Services & Custom',
  description:
    'Histology and tissue microarrays, molecular and spatial analysis, MPS and organoid models, and preclinical drug evaluation from OrgaNova.',
};

export default function ServicesPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div aria-hidden="true" className={styles.bg} />
        <div className={styles.overlay} />
        <div className={styles.heroContent}>
          <h1 className={styles.title}>Services &amp; Custom Research</h1>
          <p className={styles.subtitle}>
            OrgaNova develops human tissue–based products and research platforms
            that connect tissue resources with structural, spatial, and
            functional insight.
          </p>
        </div>
      </section>

      <section aria-labelledby="services-title" className={styles.services}>
        <div className={styles.inner}>
          <h2 className={styles.heading} id="services-title">
            Our Services
          </h2>
          <ol className={styles.list}>
            {SERVICES.map((service) => (
              <li className={styles.item} key={service.number}>
                <span aria-hidden="true" className={styles.number}>
                  {service.number}
                </span>
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="services-custom-title" className={styles.cta}>
        <div className={styles.inner}>
          <h2 id="services-custom-title">Need a custom study?</h2>
          <p>
            Tell us the tissue type, analysis, model, and timeline. Our team
            scopes custom research projects on request.
          </p>
          <div className={styles.ctaActions}>
            <ArrowButton href="/request-quote">Request a Quote</ArrowButton>
            <ArrowButton href="/contact">Contact Us</ArrowButton>
          </div>
        </div>
      </section>
    </div>
  );
}
