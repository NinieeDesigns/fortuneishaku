'use client';

import { useState } from 'react';
import { portfolio } from '@/content/portfolio';
import { PlateArt } from './PlateArt';
import styles from './ExperienceSection.module.css';

export function ExperienceSection() {
  const [activeId, setActiveId] = useState<string>(portfolio.experience[0].id);

  const activeItem =
    portfolio.experience.find((item) => item.id === activeId) ??
    portfolio.experience[0];

  return (
    <section
      id="experience"
      className={`bandLight ${styles.section}`}
      aria-labelledby="experience-heading"
    >
      <div className={`container ${styles.inner}`}>
        <header className={styles.header}>
          <h2 id="experience-heading" className={styles.heading}>
            Experience, community and recognition
          </h2>
          <p className={styles.lead}>
            Venture leadership, university engineering, community organizing,
            and awards from 2024 to 2027.
          </p>
        </header>

        <div className={styles.layout}>
          <ul className={styles.list} aria-label="Experience and recognition list">
            {portfolio.experience.map((item) => {
              const isActive = item.id === activeId;
              return (
                <li key={item.id} className={styles.rowWrap}>
                  <button
                    type="button"
                    className={`${styles.row} ${isActive ? styles.rowActive : ''}`}
                    aria-pressed={isActive}
                    onMouseEnter={() => setActiveId(item.id)}
                    onFocus={() => setActiveId(item.id)}
                    onClick={() => setActiveId(item.id)}
                  >
                    <span className={`${styles.period} tabular`}>
                      {item.period}
                    </span>
                    <span className={styles.org}>{item.organization}</span>
                    <span className={styles.role}>{item.role}</span>
                    <span className={styles.arrow} aria-hidden="true">
                      ↗
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <aside className={styles.preview} aria-live="polite">
            <div className={styles.previewArt}>
              <PlateArt artId={activeItem.artId} active />
            </div>
            <div className={styles.previewBody}>
              <div className={styles.previewTop}>
                <span className={styles.previewKind}>{activeItem.kind}</span>
                <span className={`${styles.previewPeriod} tabular`}>
                  {activeItem.period}
                </span>
              </div>
              <h3 className={styles.previewOrg}>{activeItem.organization}</h3>
              <p className={styles.previewRole}>{activeItem.role}</p>
              <p className={styles.previewDetail}>{activeItem.detail}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
