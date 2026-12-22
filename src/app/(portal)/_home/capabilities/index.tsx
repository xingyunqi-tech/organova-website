import styles from './index.module.scss';

const ASSET_ROOT = '/assets/images/home-v2';

// 1218：OUR SERVICES 四个模块，文案取自客户文档
export const SERVICES = [
  {
    number: '01',
    accent: 'violet',
    step: 'Tissue',
    image: '93466.png',
    imageAlt: 'An array of stained human tissue samples',
    title: 'Histology, TMA & Tissue Cross-Reactivity',
    summary:
      'Tissue processing, sectioning, staining, and tissue microarray (TMA) design for research studies. Tissue cross-reactivity (TCR) study support is scoped by project.',
  },
  {
    number: '02',
    accent: 'magenta',
    step: 'Analysis',
    image: '18d8f.png',
    imageAlt: 'Multicolored molecular markers in a tissue microscopy image',
    title: 'Molecular & Spatial Analysis',
    summary:
      'Project-based biomarker and spatial analysis to connect molecular signals with tissue structure and cellular organization.',
  },
  {
    number: '03',
    accent: 'bright',
    step: 'Function',
    image: 'd7dde.png',
    imageAlt: 'Human organoid models imaged with fluorescent markers',
    title: 'MPS & Organoid Models',
    summary:
      'We are developing human microphysiological systems (MPS) and organoid models to study tissue function and disease biology.',
  },
  {
    number: '04',
    accent: 'orchid',
    step: 'Evaluation',
    image: '8ec2f.png',
    imageAlt: 'Multicolored preclinical drug response curves',
    title: 'Preclinical Drug Evaluation',
    summary:
      'We are developing research workflows to evaluate compound activity, efficacy, safety, and toxicity using human tissue and functional models.',
  },
] as const;

export default function Capabilities() {
  return (
    <section
      aria-labelledby="home-capabilities-title"
      className={styles.section}
      id="services"
    >
      <h2 className={styles.heading} id="home-capabilities-title">
        OUR SERVICES
      </h2>

      <ol aria-label="Research sequence" className={styles.rail}>
        {SERVICES.map((service) => (
          <li
            className={`${styles.step} ${styles[service.accent]}`}
            key={service.number}
          >
            <span aria-hidden="true" className={styles.dot} />
            <span>{service.step}</span>
          </li>
        ))}
      </ol>

      <div className={styles.cards}>
        {SERVICES.map((service) => (
          <article
            aria-labelledby={`service-${service.number}`}
            className={`${styles.card} ${styles[service.accent]}`}
            key={service.number}
          >
            <div className={styles.media}>
              <img
                alt={service.imageAlt}
                className={styles.image}
                height={680}
                loading="lazy"
                src={`${ASSET_ROOT}/${service.image}`}
                width={684}
              />
            </div>
            <div className={styles.body}>
              <h3 className={styles.title} id={`service-${service.number}`}>
                {service.title}
              </h3>
              <p className={styles.summary}>{service.summary}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
