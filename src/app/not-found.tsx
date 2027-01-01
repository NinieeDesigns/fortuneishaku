import Link from 'next/link';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <div className={`container ${styles.page}`}>
      <p className={`${styles.code} tabular`}>404</p>
      <h1 className={styles.title}>Page not found.</h1>
      <p className={styles.copy}>
        The link may be outdated. Return to the main portfolio page to view
        Fortune Yusuf Ishaku’s about statement, projects, and experience.
      </p>
      <div className={styles.actions}>
        <Link href="/" className="btn-primary">
          Return home
        </Link>
      </div>
    </div>
  );
}
