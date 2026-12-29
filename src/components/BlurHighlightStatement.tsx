'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { HighlightSegment } from '@/content/essays';
import styles from './BlurHighlightStatement.module.css';

interface BlurHighlightStatementProps {
  segments: HighlightSegment[];
  defaultId?: string;
  variant?: 'hero' | 'prose';
  ariaLabel?: string;
}

export function BlurHighlightStatement({
  segments,
  defaultId,
  variant = 'prose',
  ariaLabel = 'Interactive statement with focus highlights',
}: BlurHighlightStatementProps) {
  const highlights = segments.filter((s) => s.type === 'highlight' && s.id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);

  const activeId = hoveredId ?? pinnedId;
  const fallbackSegment =
    highlights.find((h) => h.id === defaultId) ?? highlights[0] ?? null;
  const noteSegment =
    highlights.find((h) => h.id === activeId) ?? fallbackSegment;

  const isFiltering = activeId !== null;

  return (
    <div
      className={variant === 'hero' ? styles.wrapperHero : styles.wrapperProse}
      aria-label={ariaLabel}
      onMouseLeave={() => setHoveredId(null)}
    >
      <div
        className={variant === 'hero' ? styles.statementHero : styles.statementProse}
        data-filtering={isFiltering ? 'true' : 'false'}
      >
        {segments.map((segment, index) => {
          if (segment.type === 'text') {
            return (
              <span
                key={`t-${index}`}
                className={`${styles.plain} ${isFiltering ? styles.dimmed : ''}`}
              >
                {segment.content}
              </span>
            );
          }

          const segId = segment.id ?? `h-${index}`;
          const isActive = activeId === segId;
          const isDimmed = isFiltering && !isActive;

          return (
            <button
              key={segId}
              type="button"
              className={`${styles.highlight} ${isActive ? styles.active : ''} ${
                isDimmed ? styles.dimmed : ''
              }`}
              data-cursor="Inspect"
              aria-pressed={pinnedId === segId}
              onMouseEnter={() => setHoveredId(segId)}
              onFocus={() => setHoveredId(segId)}
              onBlur={() => setHoveredId(null)}
              onClick={() =>
                setPinnedId((current) => (current === segId ? null : segId))
              }
            >
              <span className={styles.bracket} aria-hidden="true">
                ⌜
              </span>
              <span>{segment.content}</span>
              <span className={styles.bracket} aria-hidden="true">
                ⌝
              </span>
            </button>
          );
        })}
      </div>

      {noteSegment ? (
        <aside
          className={`${styles.marginalia} ${
            isFiltering ? styles.marginaliaActive : ''
          }`}
          aria-live="polite"
        >
          <div className={styles.marginaliaHead}>
            <span className={styles.marginaliaLabel}>{noteSegment.content}</span>
            {noteSegment.meta ? (
              <span className={styles.marginaliaMeta}>{noteSegment.meta}</span>
            ) : null}
          </div>
          {noteSegment.note ? (
            <p className={styles.marginaliaNote}>{noteSegment.note}</p>
          ) : null}
          <div className={styles.marginaliaFoot}>
            {noteSegment.href ? (
              <Link
                href={noteSegment.href}
                className={styles.marginaliaLink}
                data-cursor="Open"
              >
                {noteSegment.linkLabel ?? 'Read more'}
              </Link>
            ) : (
              <span className={styles.marginaliaHint}>
                Hover or tap any bracketed phrase to isolate it
              </span>
            )}
            {pinnedId ? (
              <button
                type="button"
                className={styles.resetButton}
                onClick={() => {
                  setPinnedId(null);
                  setHoveredId(null);
                }}
              >
                Clear focus
              </button>
            ) : null}
          </div>
        </aside>
      ) : null}
    </div>
  );
}
