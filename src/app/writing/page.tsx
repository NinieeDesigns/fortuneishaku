import type { Metadata } from 'next';
import { WritingIndex } from '@/components/WritingIndex';
import { siteConfig } from '@/content/site';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Writing',
  description:
    'Essays by Fortune Yusuf Ishaku on markets, infrastructure, faith, and building from Uyo.',
};

export default function WritingPage() {
  return (
    <div className={`container ${styles.page}`}>
      <header className={styles.header}>
        <h1>Writing</h1>
        <p className={styles.lead}>
          Direct essays on markets, power, faith, and product building.
        </p>
        <div className={styles.feedRow}>
          <a href={siteConfig.rssPath} className="btn-quiet" data-cursor="Open">
            RSS feed
          </a>
        </div>
      </header>

      <WritingIndex />
    </div>
  );
}
