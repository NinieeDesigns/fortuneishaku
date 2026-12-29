'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { essays } from '@/content/essays';
import { siteConfig } from '@/content/site';
import { ventures } from '@/content/ventures';
import { useExperience } from '@/lib/experience';
import styles from './ArchiveIndex.module.css';

export function ArchiveIndex() {
  const { indexOpen, setIndexOpen, explored, totalTrackable } =
    useExperience();

  useEffect(() => {
    if (!indexOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIndexOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [indexOpen, setIndexOpen]);

  if (!indexOpen) return null;

  const isVisited = (id: string) => explored.includes(id);

  return (
    <div
      className={styles.backdrop}
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) setIndexOpen(false);
      }}
    >
      <div
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-label="Site index and archive map"
      >
        <div className={styles.top}>
          <div className={styles.headingGroup}>
            <h2 className={styles.heading}>Archive map</h2>
            <span className={`${styles.progress} tabular`}>
              Explored {Math.min(explored.length, totalTrackable)} /{' '}
              {totalTrackable}
            </span>
          </div>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={() => setIndexOpen(false)}
          >
            Close
          </button>
        </div>

        <div className={styles.grid}>
          <section className={styles.col} aria-label="Pages">
            <p className={styles.colTitle}>Pages</p>
            <ul className={styles.list}>
              <li>
                <Link
                  href="/"
                  className={styles.link}
                  onClick={() => setIndexOpen(false)}
                >
                  <span>Home</span>
                  <span className={styles.meta}>Stage</span>
                </Link>
              </li>
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={styles.link}
                    onClick={() => setIndexOpen(false)}
                  >
                    <span>{item.label}</span>
                    <span className={styles.meta}>Page</span>
                  </Link>
                </li>
              ))}
              <li>
                <a href={siteConfig.rssPath} className={styles.link}>
                  <span>RSS feed</span>
                  <span className={styles.meta}>XML</span>
                </a>
              </li>
            </ul>
          </section>

          <section className={styles.col} aria-label="Essays">
            <p className={styles.colTitle}>Writing</p>
            <ul className={styles.list}>
              {essays.map((essay) => (
                <li key={essay.slug}>
                  <Link
                    href={`/writing/${essay.slug}`}
                    className={styles.link}
                    onClick={() => setIndexOpen(false)}
                  >
                    <span>{essay.title}</span>
                    <span
                      className={`${styles.meta} ${
                        isVisited(`essay:${essay.slug}`) ? styles.seen : ''
                      }`}
                    >
                      {isVisited(`essay:${essay.slug}`) ? 'Read' : essay.topic}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.col} aria-label="Ventures and links">
            <p className={styles.colTitle}>Ventures</p>
            <ul className={styles.list}>
              {ventures.map((venture) => (
                <li key={venture.slug}>
                  <Link
                    href={`/projects#${venture.slug}`}
                    className={styles.link}
                    onClick={() => setIndexOpen(false)}
                  >
                    <span>{venture.name}</span>
                    <span
                      className={`${styles.meta} ${
                        isVisited(venture.slug) ? styles.seen : ''
                      }`}
                    >
                      {venture.status}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <p className={`${styles.colTitle} ${styles.colGap}`}>Elsewhere</p>
            <ul className={styles.socialRow}>
              {siteConfig.socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    className={styles.socialLink}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
