import type { Metadata } from 'next';
import { VentureLedger } from '@/components/VentureLedger';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Active ventures: Applift Labs, Pouch, Power Renting, Modools, and Motion Capital.',
};

export default function ProjectsPage() {
  return (
    <div className={`container ${styles.page}`}>
      <header className={styles.header}>
        <h1>Projects</h1>
        <p className={styles.lead}>
          Active builds only. Select any row to inspect what it is, why I’m
          building it, and where it stands now.
        </p>
      </header>

      <VentureLedger />
    </div>
  );
}
