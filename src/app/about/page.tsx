import type { Metadata } from 'next';
import Link from 'next/link';
import { profileContent } from '@/content/profile';
import { siteConfig } from '@/content/site';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'About',
  description:
    'First-person statement by Fortune Yusuf Ishaku: Computer Engineering at UNIUYO, Applift Labs, Uyo roots, faith, community, and recognition.',
};

export default function AboutPage() {
  return (
    <div className={`container ${styles.page}`}>
      <header className={styles.header}>
        <h1>About</h1>
        <p className={styles.declaration}>{profileContent.declaration}</p>
      </header>

      <section className={styles.story} aria-label="Statement">
        {profileContent.introParagraphs.map((paragraph, index) => (
          <p key={index} className={styles.paragraph}>
            {paragraph}
          </p>
        ))}
      </section>

      <section className={styles.tableSection} aria-labelledby="community-heading">
        <div className={styles.sectionHead}>
          <h2 id="community-heading">Community and recognition</h2>
          <p className={styles.sectionLead}>
            Selected contributions, organizing roles, and awards along the way.
          </p>
        </div>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <caption className="sr-only">
              Community roles and awards for Fortune Yusuf Ishaku
            </caption>
            <thead>
              <tr>
                <th scope="col">Year</th>
                <th scope="col">Organization</th>
                <th scope="col">Role or recognition</th>
                <th scope="col">Context</th>
              </tr>
            </thead>
            <tbody>
              {profileContent.records.map((entry) => (
                <tr key={`${entry.year}-${entry.organization}`}>
                  <td className={`${styles.cellYear} tabular`}>{entry.year}</td>
                  <td className={styles.cellOrg}>{entry.organization}</td>
                  <td className={styles.cellRole}>{entry.role}</td>
                  <td className={styles.cellNote}>{entry.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={styles.contact} aria-labelledby="correspondence-heading">
        <h2 id="correspondence-heading">Correspondence</h2>
        <p className={styles.contactCopy}>
          {profileContent.growingNote} If you want to talk about a venture, an
          essay, or building outside Lagos, write directly to{' '}
          <a href={`mailto:${siteConfig.email}`} className={styles.inlineLink}>
            {siteConfig.email}
          </a>
          . No downloadable CV, no contact form funnel.
        </p>
        <div className={styles.actions}>
          <Link href="/now" className="btn-quiet" data-cursor="Open">
            See what I’m focused on now
          </Link>
          <Link href="/writing" className="btn-quiet" data-cursor="Read">
            Read recent essays
          </Link>
        </div>
      </section>
    </div>
  );
}
