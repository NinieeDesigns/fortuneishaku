import type { Metadata } from 'next';
import { WritingIndex } from '@/components/WritingIndex';
import { siteConfig } from '@/content/site';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Writing',
  description:
    'Essays and field notes by Fortune Yusuf Ishaku on markets, infrastructure, faith, Nigeria, and building products from Uyo.',
};

export default function WritingPage() {
  return (
    <div className={`container ${styles.page}`}>
      <header className={styles.header}>
        <h1>Writing</h1>
        <p className={styles.lead}>
          Essays and thoughts on faith, markets, infrastructure, Nigeria, and
          product building. Written like thinking out loud to a sharp friend.
        </p>
        <div className={styles.feedRow}>
          <a href={siteConfig.rssPath} className="btn-quiet" data-cursor="Open">
            Subscribe via RSS feed
          </a>
        </div>
      </header>

      <WritingIndex />
    </div>
  );
}
