import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Icon, type IconName } from '../_components/icons';
import { ProductCard, ProductTags } from '../_components/product-card';
import {
  getCategory,
  getProduct,
  getRelated,
  PRODUCTS,
} from '../_lib/products';
import { AddPanel } from './add-panel';
import { Gallery } from './gallery';
import styles from './index.module.scss';

const ASSET = '/assets/images/home-v2';

const QC_CARDS: {
  icon: IconName;
  title: string;
  text: string;
  image: string;
  alt: string;
}[] = [
  {
    icon: 'microscope',
    title: 'Histology match',
    text: 'H&E and IHC compared with the parent tumor by a board-certified pathologist.',
    image: `${ASSET}/a231a.png`,
    alt: 'Stained tissue section',
  },
  {
    icon: 'dna',
    title: 'Genomic profile',
    text: 'Whole-exome and RNA sequencing data available on request under agreement.',
    image: `${ASSET}/4aafc.png`,
    alt: 'Fluorescent spatial imaging of tissue',
  },
  {
    icon: 'target',
    title: 'Drug response',
    text: 'Reference dose–response curves for standard-of-care compounds.',
    image: `${ASSET}/8ec2f.png`,
    alt: 'Dose–response curves',
  },
];

const DOCUMENTS = [
  { name: 'Product datasheet', meta: 'PDF · 2 pages' },
  { name: 'Handling and storage protocol', meta: 'PDF · 6 pages' },
  {
    name: 'Certificate of analysis',
    meta: 'Lot-specific · Provided with order',
  },
];

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'specifications', label: 'Specifications' },
  { id: 'qc-data', label: 'QC & Data' },
  { id: 'documents', label: 'Documents' },
];

export function generateStaticParams() {
  return PRODUCTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: 'Product not found' };
  return {
    title: `${product.name} | Products & Biobank`,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = getRelated(product);
  const isBiological =
    product.category !== 'reagents' && product.category !== 'tmaEquipment';
  const sections = isBiological
    ? SECTIONS
    : SECTIONS.filter(({ id }) => id !== 'qc-data');
  const keySpecs = [
    ['Tissue of origin', product.origin],
    ['Diagnosis', product.diagnosis],
    ['Species', product.species],
    ['Format', product.origin ? undefined : product.format],
  ].filter((row): row is [string, string] => Boolean(row[1]));

  return (
    <div className={styles.page}>
      <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
        <ol>
          <li>
            <Link href="/biobank">Products &amp; Biobank</Link>
          </li>
          <li>
            <Link href={`/biobank?category=${category.id}`}>
              {category.label}
            </Link>
          </li>
          <li aria-current="page">{product.name}</li>
        </ol>
      </nav>

      <section className={styles.top}>
        <div className={styles.topInner}>
          <Gallery product={product} />
          <div className={styles.info}>
            <ProductTags product={product} />
            <div className={styles.heading}>
              <h1>{product.name}</h1>
              <p className={styles.catNo}>Cat. No. {product.catNo}</p>
            </div>
            <p className={styles.description}>{product.description}</p>
            <dl className={styles.keySpecs}>
              {keySpecs.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
              <div>
                <dt>Availability</dt>
                <dd className={styles.availability}>
                  <span
                    aria-hidden="true"
                    className={
                      product.availability === 'In Stock'
                        ? styles.dotStock
                        : styles.dotOrder
                    }
                  />
                  {product.availability} · {product.leadTime}
                </dd>
              </div>
            </dl>
            <AddPanel product={product} />
            <p className={styles.legal}>
              Pricing is provided by quote.
              {isBiological &&
                ' Human-derived materials require a signed material transfer agreement.'}{' '}
              For research use only.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.details}>
        <div className={styles.detailsInner}>
          <nav aria-label="Product sections" className={styles.sectionNav}>
            {sections.map(({ id, label }, index) => (
              <a
                className={index === 0 ? styles.sectionActive : undefined}
                href={`#${id}`}
                key={id}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className={styles.twoCol}>
            <div className={styles.overview} id="overview">
              <h2>Overview</h2>
              <p>{product.overview}</p>
              <h3>What’s included</h3>
              <ul>
                {product.included.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
            <div className={styles.specCard} id="specifications">
              <h2>Specifications</h2>
              <dl>
                {product.specs.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {isBiological && (
            <div className={styles.block} id="qc-data">
              <h2>QC &amp; Data</h2>
              <div className={styles.qcGrid}>
                {QC_CARDS.map((card) => (
                  <article className={styles.qcCard} key={card.title}>
                    <img
                      alt={card.alt}
                      decoding="async"
                      loading="lazy"
                      src={card.image}
                    />
                    <div>
                      <Icon name={card.icon} size={28} strokeWidth={1.4} />
                      <h3>{card.title}</h3>
                      <p>{card.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          <div className={styles.block} id="documents">
            <h2>Documents</h2>
            <ul className={styles.docs}>
              {DOCUMENTS.map((doc) => (
                <li key={doc.name}>
                  <span className={styles.docName}>{doc.name}</span>
                  <span className={styles.docMeta}>{doc.meta}</span>
                  <Link className={styles.docLink} href="/contact">
                    Request a copy
                    <Icon name="arrow" size={18} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="related-title" className={styles.related}>
        <div className={styles.relatedInner}>
          <div className={styles.relatedHeader}>
            <h2 id="related-title">Related products</h2>
            <Link href={`/biobank?category=${category.id}`}>
              View all {category.label.toLowerCase()}
              <Icon name="arrow" size={20} />
            </Link>
          </div>
          <div className={styles.relatedGrid}>
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
