'use client';

import { useState } from 'react';
import {
  leadVenture,
  quietVenture,
  secondaryActiveVentures,
  type Venture,
} from '@/content/ventures';
import { useExperience } from '@/lib/experience';
import { PlateArt } from './PlateArt';
import styles from './VentureLedger.module.css';

export function VentureLedger() {
  const { triggerTick, markExplored } = useExperience();
  const [expandedSlug, setExpandedSlug] = useState<string | null>('pouch');
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const renderDetails = (venture: Venture) => (
    <div className={styles.detailGrid}>
      <div className={styles.detailCol}>
        <p className={styles.detailTitle}>What it is</p>
        <p className={styles.detailText}>{venture.whatItIs}</p>
      </div>
      <div className={styles.detailCol}>
        <p className={styles.detailTitle}>Why I’m building it</p>
        <p className={styles.detailText}>{venture.whyImBuildingIt}</p>
      </div>
      <div className={styles.detailCol}>
        <p className={styles.detailTitle}>Where it stands</p>
        <p className={styles.detailText}>{venture.whereItStands}</p>
      </div>
    </div>
  );

  return (
    <div className={styles.wrap}>
      {leadVenture ? (
        <article id={leadVenture.slug} className={styles.leadCard}>
          <div className={styles.leadArt}>
            <PlateArt artId={leadVenture.artId} active />
          </div>
          <div className={styles.leadContent}>
            <div className={styles.leadTop}>
              <div className={styles.leadTitleGroup}>
                <h2 className={styles.leadName}>{leadVenture.name}</h2>
                <p className={styles.leadCategory}>{leadVenture.category}</p>
              </div>
              <div className={styles.leadMeta}>
                <span className={styles.statusOperating}>
                  {leadVenture.status}
                </span>
                <span className={styles.roleText}>{leadVenture.role}</span>
              </div>
            </div>

            <p className={styles.leadSummary}>{leadVenture.summary}</p>
            {renderDetails(leadVenture)}
          </div>
        </article>
      ) : null}

      <div
        className={styles.ledger}
        onMouseLeave={() => setHoveredSlug(null)}
        role="region"
        aria-label="Active product builds"
      >
        {secondaryActiveVentures.map((venture) => {
          const isOpen = expandedSlug === venture.slug;
          const isDimmed = hoveredSlug !== null && hoveredSlug !== venture.slug;

          return (
            <article
              key={venture.slug}
              id={venture.slug}
              className={`${styles.row} ${isDimmed ? styles.rowDimmed : ''}`}
              onMouseEnter={() => setHoveredSlug(venture.slug)}
            >
              <button
                type="button"
                className={styles.rowTrigger}
                aria-expanded={isOpen}
                aria-controls={`panel-${venture.slug}`}
                data-cursor={isOpen ? 'Close' : 'Inspect'}
                onFocus={() => setHoveredSlug(venture.slug)}
                onBlur={() => setHoveredSlug(null)}
                onClick={() => {
                  triggerTick();
                  markExplored(venture.slug);
                  setExpandedSlug((current) =>
                    current === venture.slug ? null : venture.slug
                  );
                }}
              >
                <span className={styles.rowThumb}>
                  <PlateArt
                    artId={venture.artId}
                    active={isOpen || hoveredSlug === venture.slug}
                  />
                </span>
                <span className={styles.rowName}>{venture.name}</span>
                <span className={styles.rowSummary}>{venture.summary}</span>
                <span className={styles.rowStatus}>{venture.status}</span>
                <span className={styles.rowToggle} aria-hidden="true">
                  {isOpen ? '−' : '+'}
                </span>
              </button>

              <div
                id={`panel-${venture.slug}`}
                className={`${styles.panel} ${isOpen ? styles.panelOpen : ''}`}
                aria-hidden={!isOpen}
              >
                <div className={styles.panelInner}>{renderDetails(venture)}</div>
              </div>
            </article>
          );
        })}
      </div>

      {quietVenture ? (
        <aside id={quietVenture.slug} className={styles.quietBlock}>
          <div className={styles.quietThumb}>
            <PlateArt artId={quietVenture.artId} />
          </div>
          <div className={styles.quietText}>
            <div className={styles.quietHead}>
              <h2 className={styles.quietName}>{quietVenture.name}</h2>
              <span className={styles.quietStatus}>Eventually, a fund</span>
            </div>
            <p className={styles.quietCopy}>{quietVenture.summary}</p>
            <p className={styles.quietDetail}>{quietVenture.whereItStands}</p>
          </div>
        </aside>
      ) : null}
    </div>
  );
}
