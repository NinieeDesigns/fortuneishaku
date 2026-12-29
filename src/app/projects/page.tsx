import type { Metadata } from 'next';
import { VentureLedger } from '@/components/VentureLedger';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Active ventures currently being built by Fortune Yusuf Ishaku: Applift Labs, Pouch, Power Renting, Modools, and the directional thesis behind Motion Capital.',
};

export default function ProjectsPage() {
  return (
    <div className={`container ${styles.page}`}>
      <header className={styles.header}>
        <h1>Projects</h1>
        <p className={styles.lead}>
          Active builds only. Select any venture in the ledger to see what it
          is, why I’m building it, and where it stands right now. Client work
          lives on Applift Labs’ own site, not here.
        </p>
      </header>

      <VentureLedger mode="full" />
    </div>
  );
}
