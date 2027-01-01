'use client';

import { portfolio } from '@/content/portfolio';
import { useSmoothScroll } from './SmoothScroll';
import { SlotRollLink } from './SlotRollLink';
import { UyoClock } from './UyoClock';
import styles from './ContactFooter.module.css';

export function ContactFooter() {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer id="contact" className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.topGrid}>
          <div className={styles.markCol}>
            <p className={styles.monogram}>FI — 26</p>
            <p className={styles.note}>
              Direct conversations about building businesses, product
              engineering, and markets outside Lagos.
            </p>
          </div>

          <div className={styles.linksCol}>
            <div className={styles.linkRow}>
              <span className={styles.linkKey}>Email</span>
              <a
                href={`mailto:${portfolio.email}`}
                className={styles.emailLink}
              >
                {portfolio.email}
              </a>
            </div>

            <div className={styles.linkRow}>
              <span className={styles.linkKey}>Location</span>
              <span className={styles.plainVal}>{portfolio.location}</span>
            </div>

            <div className={styles.linkRow}>
              <span className={styles.linkKey}>Social</span>
              <div className={styles.socialList}>
                {portfolio.socials.map((social) => (
                  <SlotRollLink
                    key={social.label}
                    href={social.href}
                    label={social.label}
                    external
                    className={styles.socialLink}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className={styles.wordmark} aria-hidden="true">
          <span>{portfolio.firstName}</span>
          <span className={styles.surname}>{portfolio.lastName}</span>
        </div>

        <div className={styles.bottomBar}>
          <div className={styles.bottomLeft}>
            <span>{portfolio.shortLocation}</span>
            <UyoClock />
          </div>

          <span className={styles.bottomCenter}>{portfolio.tagline}</span>

          <button
            type="button"
            className={styles.topBtn}
            onClick={() => scrollTo(0)}
          >
            ↑ Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
