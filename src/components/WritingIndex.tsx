'use client';

import { useState } from 'react';
import Link from 'next/link';
import { essays, essayTopics, type EssayTopic } from '@/content/essays';
import { useExperience } from '@/lib/experience';
import styles from './WritingIndex.module.css';

export function WritingIndex() {
  const { explored, triggerTick } = useExperience();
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
              onClick={() => {
                triggerTick();
                setSelectedTopic(topic);
              }}
            >
              {topic}
            </button>
          );
        })}
      </div>

      <div className={styles.list} onMouseLeave={() => setHoveredSlug(null)}>
        {visibleEssays.map((essay) => {
          const isDimmed = hoveredSlug !== null && hoveredSlug !== essay.slug;
          const isRead = explored.includes(`essay:${essay.slug}`);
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
                <time dateTime={essay.date} className={`${styles.date} tabular`}>
                  {essay.displayDate}
                </time>
                <h2 className={styles.title}>{essay.title}</h2>
                <span className={styles.topic}>{essay.topic}</span>
                <span className={`${styles.meta} tabular`}>
                  {isRead ? 'Read' : essay.readingTime}
                </span>
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}
