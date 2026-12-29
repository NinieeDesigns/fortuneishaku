'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { stagePlates } from '@/content/stage';
import { siteConfig } from '@/content/site';
import type { HighlightSegment } from '@/content/essays';
import { useExperience } from '@/lib/experience';
import { playExpand } from '@/lib/sound';
import { BlurHighlight } from './BlurHighlight';
import { PlateArt } from './PlateArt';
import { UyoClock } from './UyoClock';
import styles from './SpatialStage.module.css';

const heroSegments: HighlightSegment[] = [
  { type: 'text', content: 'Fortune Yusuf Ishaku. Building from ' },
  {
    type: 'highlight',
    id: 'uyo',
    plateId: 'uyo',
    content: 'Uyo',
  },
  { type: 'text', content: ', leading ' },
  {
    type: 'highlight',
    id: 'applift',
    plateId: 'applift-labs',
    content: 'Applift Labs',
  },
  { type: 'text', content: ', and writing plainly on ' },
  {
    type: 'highlight',
    id: 'writing',
    plateId: 'writing',
    content: 'markets, power, and faith',
  },
  { type: 'text', content: '.' },
];

export function SpatialStage() {
  const { soundOn, triggerTick, markExplored, indexOpen, jumpOpen } =
    useExperience();
  const [activeIndex, setActiveIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const activePlate = stagePlates[activeIndex];
  const total = stagePlates.length;

  const selectPlate = useCallback(
    (index: number, expand = false) => {
      const wrapped = ((index % total) + total) % total;
      if (wrapped !== activeIndex) triggerTick();
      setActiveIndex(wrapped);
      markExplored(stagePlates[wrapped].id);
      if (expand) {
        if (soundOn) playExpand();
        setExpanded(true);
      }
    },
    [activeIndex, markExplored, soundOn, total, triggerTick]
  );

  const step = useCallback(
    (delta: number) => {
      const next = ((activeIndex + delta) % total + total) % total;
      triggerTick();
      setActiveIndex(next);
      markExplored(stagePlates[next].id);
    },
    [activeIndex, markExplored, total, triggerTick]
  );

  const handleHighlightFocus = useCallback((plateId?: string) => {
    if (!plateId) return;
    const idx = stagePlates.findIndex((p) => p.id === plateId);
    if (idx !== -1) {
      setActiveIndex(idx);
    }
  }, []);

  useEffect(() => {
    markExplored(stagePlates[0].id);
  }, [markExplored]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (indexOpen || jumpOpen) return;
      const target = event.target as HTMLElement | null;
      const isInteractive =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.tagName === 'BUTTON' ||
        target?.tagName === 'A' ||
        target?.isContentEditable;

      if (event.key === 'Escape' && expanded) {
        event.preventDefault();
        setExpanded(false);
        return;
      }

      if (isInteractive) return;

      if (event.key === ' ' || event.key === 'ArrowRight') {
        event.preventDefault();
        step(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        step(-1);
      } else if (event.key === 'Enter' && !expanded) {
        event.preventDefault();
        selectPlate(activeIndex, true);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, expanded, indexOpen, jumpOpen, selectPlate, step]);

  return (
    <section
      className={styles.stage}
      aria-label="Interactive portfolio stage"
    >
      {/* Top architectural tick ruler */}
      <div className={`container ${styles.rulerBar}`}>
        <div
          className={styles.ruler}
          role="tablist"
          aria-label="Stage plates"
        >
          {stagePlates.map((plate, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={plate.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`${plate.title}, plate ${idx + 1} of ${total}`}
                className={`${styles.tick} ${isActive ? styles.tickActive : ''}`}
                onClick={() => selectPlate(idx, expanded)}
              >
                <span className={styles.tickLine} aria-hidden="true" />
                {isActive ? (
                  <span className={styles.tickLabel}>{plate.title}</span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main spatial viewport */}
      <div className={`container ${styles.canvas}`}>
        {expanded ? (
          <div className={styles.showcase}>
            <div className={styles.showcaseFrame}>
              <PlateArt artId={activePlate.artId} active />
              <span className={styles.plateTab}>{activePlate.tag}</span>
            </div>

            <div className={styles.showcaseOverlay}>
              <h1 className={styles.showcaseTitle}>{activePlate.title}</h1>
              <div className={styles.showcaseBody}>
                <p className={styles.showcaseStatus}>
                  {activePlate.status}
                  <span className={styles.statusSep} aria-hidden="true">
                    /
                  </span>
                  <span className="tabular">{activePlate.fact}</span>
                </p>
                <p className={styles.showcaseLine}>{activePlate.line}</p>
                <div className={styles.showcaseActions}>
                  <Link
                    href={activePlate.href}
                    className="btn-primary"
                    data-cursor="Open"
                  >
                    {activePlate.ctaLabel}
                  </Link>
                  <button
                    type="button"
                    className="btn-quiet"
                    onClick={() => setExpanded(false)}
                  >
                    Close plate
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className={styles.overview}>
            <div className={styles.thesisCol}>
              <BlurHighlight
                segments={heroSegments}
                variant="marker"
                size="hero"
                onHighlightFocus={handleHighlightFocus}
                ariaLabel="Introduction to Fortune Yusuf Ishaku"
              />

              <div className={styles.activeSummary} aria-live="polite">
                <div className={styles.summaryHead}>
                  <span className={styles.summaryTitle}>
                    {activePlate.title}
                  </span>
                  <span className={styles.summaryMeta}>
                    {activePlate.status}
                  </span>
                </div>
                <p className={styles.summaryLine}>{activePlate.line}</p>
                <div className={styles.summaryActions}>
                  <Link
                    href={activePlate.href}
                    className="btn-primary"
                    data-cursor="Open"
                  >
                    {activePlate.ctaLabel}
                  </Link>
                  <button
                    type="button"
                    className="btn-quiet"
                    data-cursor="Inspect"
                    onClick={() => selectPlate(activeIndex, true)}
                  >
                    Expand plate
                  </button>
                </div>
              </div>
            </div>

            <div
              className={styles.slitRibbon}
              aria-label="Interactive archive plates"
            >
              {stagePlates.map((plate, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={plate.id}
                    type="button"
                    className={`${styles.slit} ${isActive ? styles.slitActive : ''}`}
                    data-cursor={isActive ? 'Expand' : 'Focus'}
                    aria-label={`${plate.title}: ${plate.tag}`}
                    aria-pressed={isActive}
                    onMouseEnter={() => {
                      if (idx !== activeIndex) {
                        setActiveIndex(idx);
                        triggerTick();
                      }
                    }}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => selectPlate(idx, true)}
                  >
                    <PlateArt
                      artId={plate.artId}
                      active={isActive}
                      className={styles.slitArt}
                    />
                    <span className={styles.slitTag}>{plate.tag}</span>
                    <span className={styles.slitTitle}>{plate.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Bottom perimeter strip */}
      <div className={`container ${styles.bottomBar}`}>
        <div className={styles.locationBlock}>
          <span className={styles.locPrimary}>{siteConfig.location}</span>
          <span className={`${styles.locSecondary} tabular`}>
            {siteConfig.coordinates}
          </span>
          <span className={styles.locSecondary}>
            <UyoClock />
          </span>
        </div>

        <div className={styles.controlsBlock}>
          <div
            className={`${styles.odometer} tabular`}
            aria-label={`Plate ${activeIndex + 1} of ${total}`}
          >
            <div className={styles.odometerViewport}>
              <div
                className={styles.odometerTrack}
                style={{ transform: `translateY(-${activeIndex * 100}%)` }}
              >
                {stagePlates.map((plate, idx) => (
                  <span key={plate.id} className={styles.odometerDigit}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                ))}
              </div>
            </div>
            <span className={styles.odometerSep}>/</span>
            <span className={styles.odometerTotal}>
              {String(total).padStart(2, '0')}
            </span>
          </div>

          <div className={styles.stepGroup}>
            <button
              type="button"
              className={styles.stepBtn}
              onClick={() => step(-1)}
              aria-label="Previous plate"
            >
              Prev
            </button>
            <button
              type="button"
              className={styles.stepBtn}
              onClick={() => step(1)}
              aria-label="Next plate"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
