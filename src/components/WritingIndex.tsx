'use client';

import { useState } from 'react';
import Link from 'next/link';
import { essays, essayTopics, type EssayTopic } from '@/content/essays';
import styles from './WritingIndex.module.css';

export function WritingIndex() {
  const [selectedTopic, setSelectedTopic] = useState<'All' | EssayTopic>('All');
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const visibleEssays =
    selectedTopic === 'All'
      ? essays
      : essays.filter((essay) => essay.topic === selectedTopic);

  return (
    <div className={styles.wrap}>
      <div className={styles.filters} role="group" aria-label="Filter essays by topic">
        {essayTopics.map((topic) => {
          const active = selectedTopic === topic;
          return (
            <button
              key={topic}
              type="button"
              className={`${styles.filterBtn} ${active ? styles.filterActive : ''}`}
              aria-pressed={active}
              onClick={() => setSelectedTopic(topic)}
            >
              {topic}
            </button>
          );
        })}
      </div>

      <div
        className={styles.list}
        onMouseLeave={() => setHoveredSlug(null)}
      >
        {visibleEssays.map((essay) => {
          const isDimmed = hoveredSlug !== null && hoveredSlug !== essay.slug;
          return (
            <article
              key={essay.slug}
              className={`${styles.item} ${isDimmed ? styles.itemDimmed : ''}`}
              onMouseEnter={() => setHoveredSlug(essay.slug)}
            >
              <Link
                href={`/writing/${essay.slug}`}
                className={styles.link}
                data-cursor="Read"
                onFocus={() => setHoveredSlug(essay.slug)}
                onBlur={() => setHoveredSlug(null)}
              >
                <div className={styles.meta}>
                  <time dateTime={essay.date} className="tabular">
                    {essay.displayDate}
                  </time>
                  <span>{essay.topic}</span>
                </div>
                <div className={styles.content}>
                  <h2 className={styles.title}>{essay.title}</h2>
                  <p className={styles.summary}>{essay.summary}</p>
                </div>
                <span className={`${styles.readingTime} tabular`}>
                  {essay.readingTime}
                </span>
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}
