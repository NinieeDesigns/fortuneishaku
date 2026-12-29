import Link from 'next/link';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <div className={`container ${styles.page}`}>
      <p className={`${styles.code} tabular`}>404</p>
      <h1 className={styles.title}>That page is not in this notebook.</h1>
      <p className={styles.copy}>
        The link may be outdated or the essay has not been published yet. Try
        returning home or jumping straight to the writing or active projects.
      </p>
      <div className={styles.actions}>
        <Link href="/" className="btn-primary">
          Return home
        </Link>
        <Link href="/writing" className="btn-quiet">
          Browse writing
        </Link>
        <Link href="/projects" className="btn-quiet">
          See active projects
        </Link>
      </div>
    </div>
  );
}
