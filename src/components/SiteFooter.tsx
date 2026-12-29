import Link from 'next/link';
import { siteConfig } from '@/content/site';
import { UyoClock } from './UyoClock';
import styles from './SiteFooter.module.css';

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.identity}>
          <p className={styles.name}>{siteConfig.fullName}</p>
          <p className={styles.note}>{siteConfig.tagline}</p>
          <p className={`${styles.meta} tabular`}>
            {siteConfig.location}
          </p>
          <p className={`${styles.meta} tabular`}>
            {siteConfig.coordinates}
          </p>
          <p className={styles.meta}>
            Local time: <UyoClock />
          </p>
        </div>

        <nav className={styles.column} aria-label="Footer navigation">
          <p className={styles.colHeading}>Pages</p>
          <ul className={styles.list}>
            <li>
              <Link href="/" className={styles.link}>
                Home
              </Link>
            </li>
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles.link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.column}>
          <p className={styles.colHeading}>Elsewhere</p>
          <ul className={styles.list}>
            {siteConfig.socialLinks.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={styles.link}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href={siteConfig.rssPath} className={styles.link}>
                RSS feed
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p className={styles.colophon}>{siteConfig.host}</p>
        <p className={styles.colophon}>
          No trackers, no popups, no newsletter gates.
        </p>
      </div>
    </footer>
  );
}
