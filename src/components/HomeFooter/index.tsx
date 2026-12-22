import Link from 'next/link';
import styles from './index.module.scss';

export function HomeFooter({
  email,
  linkedin,
}: {
  email?: string;
  linkedin?: string;
}) {
  return (
    <footer className={styles.footer} id="home-footer">
      <div className={styles.body}>
        <div className={styles.brand}>
          <h2>Human Biology, Before the Clinic.</h2>
          <p>
            Human Tissue · Spatial Biology · Organoid Models · Preclinical
            Research
          </p>
        </div>
        <div className={styles.info}>
          <div className={styles.contact}>
            <address>
              OrgaNova
              <br />
              3675 Market Street, Suite 200
              <br />
              Philadelphia, PA 19104
            </address>
            <div className={styles.links}>
              {email ? (
                <a className={styles.contactLink} href={`mailto:${email}`}>
                  {email}
                </a>
              ) : (
                <span className={styles.contactLink}>Company email</span>
              )}
              <a
                className={styles.contactLink}
                href={linkedin || 'https://www.linkedin.com/'}
                rel="noreferrer"
                target="_blank"
              >
                LinkedIn
              </a>
              <Link href="/contact" prefetch={false}>
                Contact Us
              </Link>
            </div>
          </div>
          <div className={styles.legal}>
            <p className={styles.copyright}>
              © {new Date().getFullYear()} OrgaNova. All rights reserved.
            </p>
            <p className={styles.policies}>
              <Link href="/privacy-policy" prefetch={false}>
                Privacy Policy
              </Link>
              <span aria-hidden="true"> · </span>
              <Link href="/terms-of-use" prefetch={false}>
                Terms of Use
              </Link>
            </p>
          </div>
        </div>
      </div>
      <div className={styles.ruo}>
        <p>
          All products and services are for research use only and are not
          intended for diagnostic or therapeutic use.
        </p>
      </div>
    </footer>
  );
}
