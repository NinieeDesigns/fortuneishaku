import type { Metadata } from 'next';
import Link from 'next/link';
import { nowContent } from '@/content/now';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Now',
  description:
    'What Fortune Yusuf Ishaku is currently building, studying, organizing, and thinking about in Uyo.',
};

export default function NowPage() {
  return (
    <div className={`container ${styles.page}`}>
      <header className={styles.header}>
        <h1>Now</h1>
        <p className={styles.intro}>{nowContent.intro}</p>
        <dl className={styles.meta}>
          <div>
            <dt className={styles.metaKey}>Updated</dt>
            <dd className={`${styles.metaVal} tabular`}>{nowContent.updated}</dd>
          </div>
          <div>
            <dt className={styles.metaKey}>Location</dt>
            <dd className={styles.metaVal}>{nowContent.location}</dd>
          </div>
        </dl>
      </header>

      <div className={styles.groups}>
        {nowContent.groups.map((group) => (
          <section key={group.heading} className={styles.group}>
            <h2 className={styles.groupHeading}>{group.heading}</h2>
            <ul className={styles.list}>
              {group.items.map((item, idx) => (
                <li key={idx} className={styles.item}>
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <footer className={styles.foot}>
        <p className={styles.footNote}>
          Inspired by the{' '}
          <a
            href="https://nownownow.com"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.inlineLink}
          >
            nownownow.com
          </a>{' '}
          convention.
        </p>
        <Link href="/projects" className="btn-quiet" data-cursor="Inspect">
          View active ventures
        </Link>
      </footer>
    </div>
  );
}
