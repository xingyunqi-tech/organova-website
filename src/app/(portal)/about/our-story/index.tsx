import styles from './index.module.scss';

/**
 * OurStory — About 页面 "Our Story" 区域
 * 1218：沿用原版式，文案换成客户文档的两段，去掉小标题和 Read Our Full Story 按钮
 */
export default function OurStory() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Our Story</h2>

        <div className={styles.storyStack}>
          <div className={styles.storyBlock}>
            <p className={styles.blockText}>
              At OrgaNova Bio, a human tissue sample marks the beginning of a
              connected research process. We develop biospecimens into
              research-ready tissue products and carry their biological value
              forward through tissue analysis, spatial biology, and functional
              organoid/MPS models.
            </p>
          </div>

          <div className={styles.storyBlock}>
            <p className={styles.blockText}>
              Together, these capabilities support disease modeling and
              preclinical drug evaluation across efficacy, safety, and toxicity.
              By maintaining a connection to the original human tissue, OrgaNova
              creates a continuous path from biological context to functional
              evidence, and from human tissue to translational insight.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
