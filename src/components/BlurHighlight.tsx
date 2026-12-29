'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { HighlightSegment } from '@/content/essays';
import styles from './BlurHighlight.module.css';

interface BlurHighlightProps {
  segments: HighlightSegment[];
  variant?: 'underline' | 'marker';
  size?: 'hero' | 'prose';
  defaultId?: string;
  showMarginalia?: boolean;
  onHighlightFocus?: (plateId?: string) => void;
  ariaLabel?: string;
}

export function BlurHighlight({
  segments,
  variant = 'underline',
  size = 'prose',
  defaultId,
  showMarginalia = false,
  onHighlightFocus,
  ariaLabel,
}: BlurHighlightProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);

  const highlights = segments.filter((s) => s.type === 'highlight' && s.id);
  const activeId = hoveredId ?? pinnedId;
  const fallback =
    highlights.find((h) => h.id === defaultId) ?? highlights[0] ?? null;
  const noteSegment = highlights.find((h) => h.id === activeId) ?? fallback;
  const isHoverFocusing = activeId !== null;

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRevealed(true);
      return;
    }

    if (size === 'hero') {
      const raf = window.requestAnimationFrame(() => setRevealed(true));
      return () => window.cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [size]);

  let markOrder = 0;

  return (
    <div
      ref={rootRef}
      className={`${styles.root} ${size === 'hero' ? styles.rootHero : styles.rootProse}`}
      aria-label={ariaLabel}
      onMouseLeave={() => {
        setHoveredId(null);
        onHighlightFocus?.(undefined);
      }}
    >
      <p
        className={`${styles.copy} ${size === 'hero' ? styles.copyHero : styles.copyProse} ${
          revealed ? styles.revealed : styles.initial
        }`}
        data-hover-focus={isHoverFocusing ? 'true' : 'false'}
      >
        {segments.map((segment, index) => {
          if (segment.type === 'text') {
            return (
              <span
                key={`t-${index}`}
                className={`${styles.plain} ${isHoverFocusing ? styles.focusDim : ''}`}
              >
                {segment.content}
              </span>
            );
          }

          const segId = segment.id ?? `h-${index}`;
          const isActive = activeId === segId;
          const isDimmed = isHoverFocusing && !isActive;
          const delayMs = 260 + markOrder * 140;
          markOrder += 1;

          return (
            <button
              key={segId}
              type="button"
              className={`${styles.mark} ${
                variant === 'marker' ? styles.markMarker : styles.markUnderline
              } ${isActive ? styles.markActive : ''} ${
                isDimmed ? styles.focusDim : ''
              }`}
              style={{ '--sweep-delay': `${delayMs}ms` } as React.CSSProperties}
              aria-pressed={pinnedId === segId}
              data-cursor="Focus"
              onMouseEnter={() => {
                setHoveredId(segId);
                onHighlightFocus?.(segment.plateId);
              }}
              onFocus={() => {
                setHoveredId(segId);
                onHighlightFocus?.(segment.plateId);
              }}
              onBlur={() => {
                setHoveredId(null);
                onHighlightFocus?.(undefined);
              }}
              onClick={() => {
                setPinnedId((current) => (current === segId ? null : segId));
                onHighlightFocus?.(segment.plateId);
              }}
            >
              <span className={styles.markText}>{segment.content}</span>
              <span
                className={`${styles.sweep} ${
                  revealed ? styles.sweepIn : ''
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </p>

      {showMarginalia && noteSegment ? (
        <aside className={styles.note} aria-live="polite">
          <div className={styles.noteHead}>
            <span className={styles.noteTitle}>{noteSegment.content}</span>
            {noteSegment.meta ? (
              <span className={`${styles.noteMeta} tabular`}>{noteSegment.meta}</span>
            ) : null}
          </div>
          {noteSegment.note ? (
            <p className={styles.noteText}>{noteSegment.note}</p>
          ) : null}
          {noteSegment.href ? (
            <Link
              href={noteSegment.href}
              className={styles.noteLink}
              data-cursor="Open"
            >
              {noteSegment.linkLabel ?? 'Open'}
            </Link>
          ) : null}
        </aside>
      ) : null}
    </div>
  );
}
