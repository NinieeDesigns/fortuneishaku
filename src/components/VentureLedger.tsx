'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  leadVenture,
  quietVenture,
  secondaryActiveVentures,
  type Venture,
} from '@/content/ventures';
import styles from './VentureLedger.module.css';

interface VentureLedgerProps {
  mode?: 'preview' | 'full';
}

export function VentureLedger({ mode = 'full' }: VentureLedgerProps) {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(
    mode === 'full' ? 'pouch' : null
  );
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
          <div className={styles.leadTop}>
            <div className={styles.leadTitleGroup}>
              <h3 className={styles.leadName}>{leadVenture.name}</h3>
              <p className={styles.leadCategory}>{leadVenture.category}</p>
            </div>
            <div className={styles.leadMeta}>
              <span className={styles.statusOperating}>{leadVenture.status}</span>
              <span className={styles.roleText}>{leadVenture.role}</span>
            </div>
          </div>

          <p className={styles.leadSummary}>{leadVenture.summary}</p>

          {mode === 'full' ? (
            renderDetails(leadVenture)
          ) : (
            <div className={styles.leadAction}>
              <Link
                href={`/projects#${leadVenture.slug}`}
                className="btn-quiet"
                data-cursor="Inspect"
              >
                Read the full operating picture
              </Link>
            </div>
          )}
        </article>
      ) : null}

      <div
        className={styles.ledger}
        onMouseLeave={() => setHoveredSlug(null)}
        role="region"
        aria-label="Other active ventures"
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
                onClick={() =>
                  setExpandedSlug((current) =>
                    current === venture.slug ? null : venture.slug
                  )
                }
              >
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
          <div className={styles.quietHead}>
            <h3 className={styles.quietName}>{quietVenture.name}</h3>
            <span className={styles.quietStatus}>Eventually, a fund</span>
          </div>
          <p className={styles.quietCopy}>{quietVenture.summary}</p>
          {mode === 'full' ? (
            <p className={styles.quietDetail}>{quietVenture.whereItStands}</p>
          ) : null}
        </aside>
      ) : null}
    </div>
  );
}
